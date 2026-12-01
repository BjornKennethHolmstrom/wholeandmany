import { describe, expect, it } from 'vitest';
import {
  activityIds, sceneIds, assumptionIds, settingIds, patternIds, fieldIds,
  possibilitiesText, emptyDraft, getInspiration, exportExploration,
  type Inspiration
} from './possibilities';

const sources: Inspiration[] = [
  ...sceneIds.flatMap((scene) => assumptionIds.map((assumption) => ({ kind: 'reframe' as const, scene, assumption }))),
  ...settingIds.flatMap((setting) => patternIds.map((pattern) => ({ kind: 'combine' as const, setting, pattern })))
];

describe('Possibilities', () => {
  it('has complete distinct examples and matching identifiers in both languages', () => {
    expect(sources).toHaveLength(15);
    for (const copy of Object.values(possibilitiesText)) {
      expect(Object.keys(copy.activities)).toEqual([...activityIds]);
      expect(Object.keys(copy.scenes)).toEqual([...sceneIds]);
      expect(Object.keys(copy.settings)).toEqual([...settingIds]);
      expect(Object.keys(copy.patterns)).toEqual([...patternIds]);
      expect(Object.keys(copy.fields)).toEqual([...fieldIds]);
      for (const scene of sceneIds) expect(Object.keys(copy.scenes[scene].assumptions)).toEqual([...assumptionIds]);
      for (const setting of settingIds) expect(Object.keys(copy.combinations[setting])).toEqual([...patternIds]);
      const sparks = sources.map((source) => getInspiration(copy, source));
      expect(new Set(sparks.map((spark) => spark.title)).size).toBe(15);
      for (const spark of sparks) {
        expect(spark.title.trim()).not.toBe('');
        expect(spark.idea.trim()).not.toBe('');
        expect(spark.question.trim()).not.toBe('');
      }
    }
  });

  it('exports localized inspiration and preserves user-authored text verbatim', () => {
    const draft = emptyDraft();
    draft.seed = '  Min egen fråga\nMy own question.  ';
    draft.variation = 'En ny idé';
    const original = { ...draft };
    for (const copy of Object.values(possibilitiesText)) {
      for (const source of sources) {
        const result = exportExploration(copy, draft, source);
        expect(result).toContain(getInspiration(copy, source).idea);
        expect(result).toContain(draft.seed);
        expect(result).toContain(draft.variation);
        expect(result).not.toContain(copy.fields.experiment.title + '\n');
      }
      expect(exportExploration(copy, draft, null)).not.toContain(copy.inspiration);
    }
    expect(draft).toEqual(original);
    expect(emptyDraft()).not.toBe(emptyDraft());
  });
});
