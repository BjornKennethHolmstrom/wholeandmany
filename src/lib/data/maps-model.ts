// Fictional models for exploring representations, not measurements of real places.
export type Layer = 'daily' | 'water' | 'access';
export const townFeatures = [
	{ id: 'homes', x: 78, y: 92, layers: ['daily', 'access'] },
	{ id: 'school', x: 177, y: 65, layers: ['daily', 'access'] },
	{ id: 'clinic', x: 275, y: 83, layers: ['daily', 'access'] },
	{ id: 'park', x: 80, y: 192, layers: ['daily', 'water'] },
	{ id: 'wetland', x: 271, y: 190, layers: ['water'] },
	{ id: 'bridge', x: 177, y: 143, layers: ['water', 'access'] },
	{ id: 'stop', x: 267, y: 139, layers: ['access'] },
	{ id: 'well', x: 78, y: 139, layers: ['water'] }
] as const;
export function visibleFeatures(layer: Layer, reveal: boolean) {
	return townFeatures.filter((f) => reveal || (f.layers as readonly Layer[]).includes(layer));
}
export const temperatures = [
	22, 24, 34, 32, 22, 24, 34, 32, 26, 26, 22, 22, 26, 26, 22, 22
] as const;
export type Partition = 'cells' | 'quadrants' | 'rows' | 'columns' | 'whole';
export const partitions: Record<Partition, [number, number]> = {
	cells: [1, 1],
	quadrants: [2, 2],
	rows: [2, 4],
	columns: [4, 2],
	whole: [4, 4]
};
export function aggregate(partition: Partition) {
	const [height, width] = partitions[partition];
	const result: {
		row: number;
		col: number;
		height: number;
		width: number;
		mean: number;
		count: number;
		hot: number;
	}[] = [];
	for (let row = 0; row < 4; row += height)
		for (let col = 0; col < 4; col += width) {
			const values: number[] = [];
			for (let y = row; y < row + height; y++)
				for (let x = col; x < col + width; x++) values.push(temperatures[y * 4 + x]);
			result.push({
				row,
				col,
				height,
				width,
				mean: values.reduce((a, b) => a + b, 0) / values.length,
				count: values.length,
				hot: values.filter((v) => v >= 30).length
			});
		}
	return result;
}
export const routes = [
	{
		id: 'short',
		distance: 1.2,
		minutes: 18,
		stepFree: false,
		points: '28,126 110,64 240,64 332,126'
	},
	{ id: 'fast', distance: 2, minutes: 15, stepFree: false, points: '28,126 110,20 240,20 332,126' },
	{
		id: 'level',
		distance: 1.8,
		minutes: 20,
		stepFree: true,
		points: '28,126 110,214 240,214 332,126'
	}
] as const;
export type Metric = 'distance' | 'minutes';
export function rankRoutes(metric: Metric, stepFree: boolean) {
	return routes.filter((r) => !stepFree || r.stepFree).sort((a, b) => a[metric] - b[metric]);
}
