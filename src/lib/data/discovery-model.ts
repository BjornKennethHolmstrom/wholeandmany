export const moments = ['points', 'heat', 'figure', 'network', 'naming'] as const;
export type Moment = (typeof moments)[number];
export type FurtherMoment = Exclude<Moment, 'points'>;
export type Network = 'ring' | 'triangles';
export const nodes = Array.from({ length: 6 }, (_, id) => ({
  id,
  x: 160 + 88 * Math.cos(-Math.PI / 2 + id * Math.PI / 3),
  y: 120 + 88 * Math.sin(-Math.PI / 2 + id * Math.PI / 3)
}));
export const networks = {
  ring: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]],
  triangles: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3]]
} as const;
export function componentCount(network: Network): number {
  const seen = new Set<number>();
  let count = 0;
  for (const { id } of nodes) {
    if (seen.has(id)) continue;
    count++;
    const pending = [id];
    while (pending.length) {
      const current = pending.pop()!;
      if (seen.has(current)) continue;
      seen.add(current);
      for (const [a, b] of networks[network]) {
        if (a === current && !seen.has(b)) pending.push(b);
        if (b === current && !seen.has(a)) pending.push(a);
      }
    }
  }
  return count;
}
