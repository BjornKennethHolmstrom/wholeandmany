import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import site from './data/site.json';
import explorations from './data/paradox-explorations.json';
import parts from './data/parts-wholes.json';
import experiments from './data/paradox-question.json';
import observer from './data/observer-observed.json';
import { mapsText } from './data/maps-reality';
import { pages, relatedLabel, type PageKey } from './routes';

const langs = ['en', 'sv'] as const;

describe('Route registry', () => {
	it('points every page at an existing route file', () => {
		for (const [key, info] of Object.entries(pages)) {
			const dir = info.route === '/' ? 'src/routes' : `src/routes${info.route}`;
			expect(existsSync(`${dir}/+page.svelte`), key).toBe(true);
		}
	});

	it('has labels in both languages', () => {
		for (const info of Object.values(pages)) {
			for (const lang of langs) expect(info.label[lang].trim()).not.toBe('');
		}
		for (const lang of langs) expect(relatedLabel[lang].trim()).not.toBe('');
	});

	it('keeps navigation labels identical to the titles in the content files', () => {
		for (const lang of langs) {
			const [perspective, paradox, distinction, garden] = site[lang].labs;
			expect(pages.perspective.label[lang]).toBe(perspective.title);
			expect(pages.paradox.label[lang]).toBe(paradox.title);
			expect(pages.distinction.label[lang]).toBe(distinction.title);
			expect(pages.garden.label[lang]).toBe(garden.title);
			expect(pages.living.label[lang]).toBe(garden.wings[0]);
			expect(pages.possibilities.label[lang]).toBe(garden.wings[1]);
			expect(pages.navigate.label[lang]).toBe(explorations[lang].navigate);
			expect(pages.interrelate.label[lang]).toBe(explorations[lang].interrelate);
			expect(pages.contemplate.label[lang]).toBe(explorations[lang].contemplate);
			expect(pages.parts.label[lang]).toBe(parts[lang].title);
			expect(pages.experiments.label[lang]).toBe(experiments[lang].title);
			expect(pages.observer.label[lang]).toBe(observer[lang].title);
			expect(pages.maps.label[lang]).toBe(mapsText[lang].title);
			expect(pages.about.label[lang]).toBe(site[lang].about);
			expect(pages.explore.label[lang]).toBe(`← ${site[lang].back}`);
		}
	});

	it('links every lab card to a registered page, identically in both languages', () => {
		expect(site.en.labs.map((l) => l.page)).toEqual(site.sv.labs.map((l) => l.page));
		for (const lab of site.en.labs) {
			expect(lab.page in pages, lab.id).toBe(true);
			expect(pages[lab.page as PageKey].route).toBe(`/${lab.id}`);
		}
	});
});
