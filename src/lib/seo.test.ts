import { describe, expect, it } from 'vitest';
import { absoluteUrl, normalizeOrigin } from './seo';

describe('SEO helpers', () => {
	it('accepts only http(s) origins and strips paths', () => {
		expect(normalizeOrigin('https://example.github.io/repo/')).toBe('https://example.github.io');
		expect(normalizeOrigin(' http://localhost:4173 ')).toBe('http://localhost:4173');
		for (const bad of [
			'',
			'   ',
			undefined,
			null,
			'example.org',
			'javascript:alert(1)',
			'ftp://x'
		]) {
			expect(normalizeOrigin(bad)).toBeUndefined();
		}
	});

	it('builds absolute URLs only when an origin is configured', () => {
		expect(absoluteUrl(undefined, '/a/')).toBeUndefined();
		expect(absoluteUrl('https://example.org', '/repo/distinction/canvas/')).toBe(
			'https://example.org/repo/distinction/canvas/'
		);
		expect(absoluteUrl('https://example.org', '/')).toBe('https://example.org/');
	});
});
