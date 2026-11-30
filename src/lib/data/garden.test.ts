import { describe, expect, it } from 'vitest';
import { doorIds, questionIds, gardenText } from './garden';

describe('Living Questions bilingual contract', () => {
  it('has five distinct questions and five doorways per language', () => {
    expect(new Set(questionIds).size).toBe(5);
    expect(new Set(doorIds).size).toBe(5);
    for (const lang of ['en', 'sv'] as const) {
      const t = gardenText[lang];
      expect(Object.keys(t.questions)).toEqual([...questionIds]);
      expect(Object.keys(t.doorNames)).toEqual([...doorIds]);
      for (const id of questionIds) {
        expect(Object.keys(t.questions[id].doors)).toEqual([...doorIds]);
        for (const door of doorIds) {
          for (const value of Object.values(t.questions[id].doors[door])) expect(value.trim()).not.toBe('');
        }
        expect(t.questions[id].related).toEqual(gardenText.en.questions[id].related);
      }
    }
  });
});
