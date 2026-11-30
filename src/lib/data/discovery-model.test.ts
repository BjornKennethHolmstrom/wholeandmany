import { describe, expect, it } from 'vitest';
import { componentCount, moments, networks, nodes } from './discovery-model';
import { discoveryText } from './discovery-text';
import { aggregate } from './maps-model';

describe('discovery moments', () => {
  it('has a title and theme for every moment in both languages', () => {
    for (const text of Object.values(discoveryText)) {
      expect(Object.keys(text.titles)).toEqual([...moments]);
      expect(Object.keys(text.themes)).toEqual([...moments]);
    }
  });
  it('keeps network sizes constant while changing connectedness', () => {
    expect(nodes).toHaveLength(6);
    for (const links of Object.values(networks)) {
      expect(links).toHaveLength(6);
      expect(new Set(links.map(([a, b]) => [a, b].sort().join(','))).size).toBe(6);
      expect(new Set(links.flat()).size).toBe(6);
    }
    expect(componentCount('ring')).toBe(1);
    expect(componentCount('triangles')).toBe(2);
  });
  it('uses the same heat model as Maps & Reality', () => {
    expect(aggregate('whole')[0].mean).toBe(26);
    expect(aggregate('cells').filter(g => g.mean >= 30)).toHaveLength(4);
  });
});
