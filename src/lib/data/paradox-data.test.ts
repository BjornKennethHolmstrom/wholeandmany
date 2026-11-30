import { describe, expect, it } from 'vitest';
import practical from './paradox-playground.json';
import explorations from './paradox-explorations.json';

describe('Paradox Playground data contracts', () => {
  it('uses the same eight case IDs across practical and relational wings and both languages', () => {
    const ids = practical.en.cases.map(c => c.id);
    expect(new Set(ids).size).toBe(8);
    for (const locale of ['en', 'sv'] as const) {
      expect(practical[locale].cases.map(c => c.id)).toEqual(ids);
      expect(explorations[locale].relations.map(c => c.id)).toEqual(ids);
    }
  });
  it('provides an outcome for each approach in each context', () => {
    for (const locale of ['en', 'sv'] as const) {
      for (const c of practical[locale].cases) {
        expect(c.contexts).toHaveLength(2);
        expect(c.approaches).toHaveLength(4);
        expect(c.poles).toHaveLength(2);
        for (const approach of c.approaches) {
          expect(approach.outcomes).toHaveLength(c.contexts.length);
          for (const outcome of approach.outcomes) {
            for (const text of [outcome.gain, outcome.cost, outcome.test]) expect(text.trim()).not.toBe('');
          }
        }
      }
    }
  });
  it('preserves reciprocal descriptions and a counterexample for every relation', () => {
    for (const locale of ['en', 'sv'] as const) {
      for (const c of explorations[locale].relations) {
        for (const text of [c.ab,c.ba,c.lossA,c.lossB,c.emergence,c.limitText,c.prompt]) expect(text.trim()).not.toBe('');
      }
    }
  });
  it('has six complete contemplations with aligned IDs and steps', () => {
    expect(explorations.en.contemplations).toHaveLength(6);
    expect(explorations.sv.contemplations.map(c => c.id)).toEqual(explorations.en.contemplations.map(c => c.id));
    for (const locale of ['en', 'sv'] as const) {
      expect(explorations[locale].steps).toHaveLength(6);
      for (const c of explorations[locale].contemplations) {
        expect(c.steps).toHaveLength(6);
        expect(c.steps.every(s => s.trim().length > 0)).toBe(true);
      }
    }
  });
});
