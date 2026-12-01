import { describe, expect, it } from 'vitest';
import site from './site.json';
import canvas from './distinction-lab.json';

const sameShape = (a: unknown, b: unknown, path = ''): string[] => {
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length !== b.length) return [`${path}: length ${a.length} vs ${b.length}`];
		return a.flatMap((v, i) => sameShape(v, b[i], `${path}[${i}]`));
	}
	if (a && b && typeof a === 'object' && typeof b === 'object') {
		const ka = Object.keys(a).sort();
		const kb = Object.keys(b).sort();
		if (ka.join() !== kb.join()) return [`${path}: keys differ (${ka.join()} | ${kb.join()})`];
		return ka.flatMap((k) =>
			sameShape(
				(a as Record<string, unknown>)[k],
				(b as Record<string, unknown>)[k],
				`${path}.${k}`
			)
		);
	}
	return typeof a === typeof b ? [] : [`${path}: type differs`];
};

describe('Bilingual content parity', () => {
	it('site.json has identical structure in English and Swedish', () => {
		expect(sameShape(site.en, site.sv)).toEqual([]);
	});
	it('the Canvas content has identical structure in English and Swedish', () => {
		expect(sameShape(canvas.en, canvas.sv)).toEqual([]);
	});
});
