import { describe, expect, it } from 'vitest';
import { cubes, observe } from './observer-model';
import observer from './observer-observed.json';
import dilemmas from './perspective-lab.json';

describe('observation model', () => {
  it('projects nine cubes without counting hidden depth as additional squares', () => {
    expect(cubes).toHaveLength(9);
    expect(['front', 'side', 'top'].map((mode) => observe('viewpoint', mode).occupied)).toEqual([6, 5, 6]);
    expect(observe('viewpoint', 'front').grid).not.toEqual(observe('viewpoint', 'top').grid);
  });
  it('distinguishes unobserved values from zero and computes observed means', () => {
    expect(observe('sampling', 'early').values).toEqual([18, 24, 30, null, null, null, null, null]);
    expect(observe('sampling', 'early').mean).toBe(24);
    expect(observe('sampling', 'late').mean).toBe(5);
    expect(observe('sampling', 'all').mean).toBe(13.75);
  });
  it('applies instrument resolution before the threshold decision', () => {
    expect(['fine', 'unit', 'coarse'].map((mode) => observe('instrument', mode).above)).toEqual([3, 3, 1]);
    expect(observe('instrument', 'coarse').values).toEqual([20, 20, 20, 20, 20, 22]);
  });
  it('keeps language-independent identifiers and lens order aligned', () => {
    expect(observer.sv.cases.map((c) => [c.id, c.modes.map((m) => m.id)])).toEqual(observer.en.cases.map((c) => [c.id, c.modes.map((m) => m.id)]));
    expect(dilemmas.sv.scenarios.map((s) => s.id)).toEqual(dilemmas.en.scenarios.map((s) => s.id));
    expect(dilemmas.sv.lenses.map((l) => l.id)).toEqual(dilemmas.en.lenses.map((l) => l.id));
    for (const lang of ['en', 'sv'] as const) {
      for (const scenario of dilemmas[lang].scenarios) expect(scenario.voices).toHaveLength(dilemmas[lang].lenses.length);
    }
  });
});
