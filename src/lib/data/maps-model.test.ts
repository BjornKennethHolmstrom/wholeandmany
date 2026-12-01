import { describe, expect, it } from 'vitest';
import {
	aggregate,
	partitions,
	rankRoutes,
	temperatures,
	townFeatures,
	visibleFeatures,
	type Partition,
	type Layer
} from './maps-model';
import { mapsText } from './maps-reality';

describe('Maps & Reality', () => {
	it('selects thematic features without changing the underlying town', () => {
		const layers: Layer[] = ['daily', 'water', 'access'];
		expect(layers.map((l) => visibleFeatures(l, false).length)).toEqual([4, 4, 5]);
		for (const l of layers) expect(visibleFeatures(l, true)).toEqual(townFeatures);
	});
	it('preserves every original cell exactly once under every partition', () => {
		for (const p of Object.keys(partitions) as Partition[]) {
			const groups = aggregate(p);
			const seen = new Set<number>();
			for (const g of groups)
				for (let y = g.row; y < g.row + g.height; y++)
					for (let x = g.col; x < g.col + g.width; x++) {
						const index = y * 4 + x;
						expect(seen.has(index)).toBe(false);
						seen.add(index);
					}
			expect(seen.size).toBe(16);
			expect(groups.reduce((a, g) => a + g.mean * g.count, 0)).toBe(
				temperatures.reduce<number>((a, v) => a + v, 0)
			);
			expect(groups.reduce((a, g) => a + g.hot, 0)).toBe(4);
		}
	});
	it('reveals or hides the same hotspot depending on the aggregation', () => {
		expect(aggregate('whole')[0].mean).toBe(26);
		expect(aggregate('quadrants').map((g) => g.mean)).toEqual([23, 33, 26, 22]);
		for (const p of ['rows', 'columns', 'whole'] as const)
			expect(aggregate(p).filter((g) => g.mean >= 30)).toHaveLength(0);
		for (const p of ['cells', 'quadrants'] as const)
			expect(
				aggregate(p)
					.filter((g) => g.mean >= 30)
					.reduce((a, g) => a + g.hot, 0)
			).toBe(4);
	});
	it('changes the conditional route ranking by criterion and constraint', () => {
		expect(rankRoutes('distance', false)[0].id).toBe('short');
		expect(rankRoutes('minutes', false)[0].id).toBe('fast');
		for (const m of ['distance', 'minutes'] as const)
			expect(rankRoutes(m, true).map((r) => r.id)).toEqual(['level']);
	});
	it('uses the same case IDs and map labels in both languages', () => {
		expect(mapsText.en.cases.map((c) => c.id)).toEqual(mapsText.sv.cases.map((c) => c.id));
		expect(Object.keys(mapsText.en.features)).toEqual(Object.keys(mapsText.sv.features));
		expect(Object.keys(mapsText.en.aggregation.options)).toEqual(
			Object.keys(mapsText.sv.aggregation.options)
		);
	});
});
