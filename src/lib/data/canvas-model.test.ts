import { describe, expect, it } from 'vitest';
import canvasData from './distinction-lab.json';
import {
	compareCanvases,
	makeCanvas,
	reconsider,
	region,
	translateCanvas,
	type Canvas
} from './canvas-model';

const counter = () => {
	let n = 0;
	return () => ++n;
};

describe('Canvas model', () => {
	it('builds a preset canvas in the requested language', () => {
		const en = makeCanvas('work', 'en', counter());
		const sv = makeCanvas('work', 'sv', counter());
		expect(en.a).toBe(canvasData.en.presets[0].a);
		expect(sv.a).toBe(canvasData.sv.presets[0].a);
		expect(en.examples.map((e) => e.preset)).toEqual([0, 1, 2, 3, 4]);
		expect(makeCanvas('custom', 'en', counter()).examples).toHaveLength(1);
	});

	it('classifies examples into regions', () => {
		expect(region({ a: '?', b: 'y' })).toBe('pending');
		expect(region({ a: 'y', b: 'y' })).toBe('both');
		expect(region({ a: 'y', b: 'n' })).toBe('onlyA');
		expect(region({ a: 'n', b: 'y' })).toBe('onlyB');
		expect(region({ a: 'n', b: 'n' })).toBe('neither');
	});

	it('translates unmodified preset text and keeps judgments and ids', () => {
		for (const preset of canvasData.en.presets.map((p) => p.id)) {
			const c = makeCanvas(preset, 'en', counter());
			c.examples[0] = { ...c.examples[0], a: 'y', b: 'n' };
			const sv = translateCanvas(c, preset, 'en', 'sv');
			const expected = makeCanvas(preset, 'sv', counter());
			expect(sv.a).toBe(expected.a);
			expect(sv.cb).toBe(expected.cb);
			expect(sv.examples.map((e) => e.text)).toEqual(expected.examples.map((e) => e.text));
			expect(sv.examples.map((e) => e.id)).toEqual(c.examples.map((e) => e.id));
			expect([sv.examples[0].a, sv.examples[0].b]).toEqual(['y', 'n']);
			expect(translateCanvas(sv, preset, 'sv', 'en')).toEqual(c);
		}
	});

	it('leaves user-authored text, edited preset text and added examples untouched', () => {
		const c: Canvas = makeCanvas('work', 'en', counter());
		c.a = 'Labour'; // user renamed category A
		c.ca = c.ca + ' (my wording)';
		c.examples[1] = { ...c.examples[1], text: 'A child invents a new game', a: 'y', b: 'y' };
		c.examples.push({ id: 99, text: 'My own example', a: 'n', b: 'y', preset: null });
		const sv = translateCanvas(c, 'work', 'en', 'sv');
		expect(sv.a).toBe('Labour');
		expect(sv.ca).toBe(c.ca);
		expect(sv.cb).toBe(canvasData.sv.presets[0].cb);
		expect(sv.examples[1]).toEqual(c.examples[1]);
		expect(sv.examples[5]).toEqual(c.examples[5]);
		expect(sv.examples[0].text).toBe(canvasData.sv.presets[0].examples[0]);
	});

	it('does nothing for custom canvases or an unchanged language', () => {
		const custom = makeCanvas('custom', 'en', counter());
		custom.a = 'Mine';
		expect(translateCanvas(custom, 'custom', 'en', 'sv')).toBe(custom);
		const work = makeCanvas('work', 'en', counter());
		expect(translateCanvas(work, 'work', 'en', 'en')).toBe(work);
	});

	it('reconsider clears only the judgments', () => {
		const e = { id: 1, text: 'x', a: 'y', b: 'n', preset: null } as const;
		expect(reconsider(e)).toEqual({ id: 1, text: 'x', a: '?', b: '?', preset: null });
	});

	it('compares snapshots by example id, so rewording is not remove-and-add', () => {
		const base = makeCanvas('work', 'en', counter());
		base.examples[0] = { ...base.examples[0], a: 'y', b: 'y' };
		const saved = structuredClone(base);
		const now = structuredClone(base);
		now.examples[0] = { ...now.examples[0], text: 'Reworded', b: 'n' };
		now.examples[1] = { ...now.examples[1], a: 'n' };
		now.examples.push({ id: 50, text: 'New one', a: '?', b: '?', preset: null });
		now.examples = now.examples.filter((e) => e.id !== base.examples[4].id);
		const diff = compareCanvases(saved, now);
		expect(diff.compared).toHaveLength(4);
		expect(diff.changed.map((e) => e.id)).toEqual([base.examples[0].id, base.examples[1].id]);
		expect(diff.added.map((e) => e.id)).toEqual([50]);
		expect(diff.removed.map((e) => e.id)).toEqual([base.examples[4].id]);
	});
});
