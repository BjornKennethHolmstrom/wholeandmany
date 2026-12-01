import { describe, expect, it } from 'vitest';
import canvas from './distinction-lab.json';
import experiments from './paradox-question.json';
import parts from './parts-wholes.json';

describe('Distinction Lab data', () => {
	it('preserves preset and experiment identifiers across languages', () => {
		expect(canvas.en.presets.map((p) => p.id)).toEqual(canvas.sv.presets.map((p) => p.id));
		expect(experiments.en.cases.map((c) => c.id)).toEqual([
			'boundary',
			'dichotomy',
			'heap',
			'ship',
			'liar'
		]);
		expect(experiments.sv.cases.map((c) => c.id)).toEqual(experiments.en.cases.map((c) => c.id));
	});
	it('keeps graph topology and boundary membership identical across languages', () => {
		const topology = (lang: typeof parts.en) =>
			lang.cases.map((c) => ({
				id: c.id,
				nodes: c.nodes.map((n) => n.id),
				edges: c.edges.map((e) => [e.a, e.b]),
				frames: c.frames.map((f) => ({ id: f.id, members: f.members }))
			}));
		expect(topology(parts.en)).toEqual(topology(parts.sv));
		for (const lang of [parts.en, parts.sv])
			for (const c of lang.cases) {
				const nodes = new Set(c.nodes.map((n) => n.id));
				expect(nodes.size).toBe(c.nodes.length);
				for (const e of c.edges) {
					expect(nodes.has(e.a)).toBe(true);
					expect(nodes.has(e.b)).toBe(true);
				}
				for (const f of c.frames) expect(f.members.every((id) => nodes.has(id))).toBe(true);
			}
	});
});
