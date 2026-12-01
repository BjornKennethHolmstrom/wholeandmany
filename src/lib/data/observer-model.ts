// Fixed, synthetic data: a model reference is known here by construction.
export const cubes = [
	[0, 0, 0],
	[1, 0, 0],
	[2, 0, 0],
	[0, 1, 0],
	[0, 0, 1],
	[0, 0, 2],
	[1, 0, 1],
	[2, 1, 0],
	[2, 2, 0]
];
export const intervals = [
	'08:00–08:30',
	'08:30–09:00',
	'09:00–09:30',
	'09:30–10:00',
	'10:00–10:30',
	'10:30–11:00',
	'11:00–11:30',
	'11:30–12:00'
];
export const counts = [18, 24, 30, 14, 9, 5, 7, 3];
export const temperatures = [19.6, 20.1, 20.4, 20.6, 20.9, 21.2];
export type Observation = {
	grid: boolean[];
	values: (number | null)[];
	occupied: number;
	samples: number;
	mean: number | null;
	above: number;
};
export function observe(kind: string, mode: string): Observation {
	const out: Observation = { grid: [], values: [], occupied: 0, samples: 0, mean: null, above: 0 };
	if (kind === 'viewpoint') {
		const axes = mode === 'side' ? [1, 2] : mode === 'top' ? [0, 1] : [0, 2];
		out.grid = Array.from({ length: 9 }, (_, i) =>
			cubes.some((c) => c[axes[0]] === i % 3 && c[axes[1]] === 2 - Math.floor(i / 3))
		);
		out.occupied = out.grid.filter(Boolean).length;
	} else if (kind === 'sampling') {
		out.values = counts.map((v, i) =>
			mode === 'all' || (mode === 'early' && i < 3) || (mode === 'late' && i >= 5) ? v : null
		);
		const seen = out.values.filter((v): v is number => v !== null);
		out.samples = seen.length;
		out.mean = seen.length ? seen.reduce((a, b) => a + b, 0) / seen.length : null;
	} else if (kind === 'instrument') {
		const step = mode === 'fine' ? 0.1 : mode === 'unit' ? 1 : 2;
		out.values = temperatures.map((v) => Number((Math.round(v / step) * step).toFixed(1)));
		out.above = out.values.filter((v) => v !== null && v >= 20.5).length;
	}
	return out;
}
