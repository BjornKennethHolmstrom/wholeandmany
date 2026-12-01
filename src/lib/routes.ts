import type { RouteId } from '$app/types';
import type { Language } from './stores/language';

/**
 * Single source of truth for page routes and the short labels used in
 * cross-page navigation. Labels are the same strings that were previously
 * inlined in each page; `routes.test.ts` checks them against the content files.
 */
export type PageKey =
	| 'home'
	| 'explore'
	| 'about'
	| 'perspective'
	| 'dilemmas'
	| 'observer'
	| 'paradox'
	| 'navigate'
	| 'interrelate'
	| 'contemplate'
	| 'distinction'
	| 'experiments'
	| 'canvas'
	| 'parts'
	| 'maps'
	| 'garden'
	| 'living'
	| 'possibilities';

export type PageInfo = { route: RouteId; hash?: string; label: Record<Language, string> };

export const pages: Record<PageKey, PageInfo> = {
	home: { route: '/', label: { en: 'Whole & Many', sv: 'Whole & Many' } },
	explore: {
		route: '/',
		hash: '#explore',
		label: { en: '← All environments', sv: '← Alla miljöer' }
	},
	about: { route: '/about', label: { en: 'About', sv: 'Om' } },
	perspective: {
		route: '/perspective',
		label: { en: 'Perspective Lab', sv: 'Perspektivlabbet' }
	},
	dilemmas: {
		route: '/perspective/dilemmas',
		label: { en: 'Dilemmas', sv: 'Dilemman' }
	},
	observer: {
		route: '/perspective/observer',
		label: { en: 'Observer & Observed', sv: 'Observatör och observerat' }
	},
	paradox: {
		route: '/paradox',
		label: { en: 'Paradox Playground', sv: 'Paradoxverkstaden' }
	},
	navigate: { route: '/paradox/navigate', label: { en: 'Navigate', sv: 'Navigera' } },
	interrelate: { route: '/paradox/interrelate', label: { en: 'Interrelate', sv: 'Samspel' } },
	contemplate: {
		route: '/paradox/contemplate',
		label: { en: 'Contemplate', sv: 'Kontemplera' }
	},
	distinction: {
		route: '/distinction',
		label: { en: 'Distinction Lab', sv: 'Distinktionslabbet' }
	},
	experiments: {
		route: '/distinction/experiments',
		label: { en: 'Experiments', sv: 'Experiment' }
	},
	canvas: { route: '/distinction/canvas', label: { en: 'Canvas', sv: 'Duken' } },
	parts: {
		route: '/distinction/parts',
		label: { en: 'Parts & Wholes', sv: 'Delar och helheter' }
	},
	maps: {
		route: '/distinction/maps',
		label: { en: 'Maps & Reality', sv: 'Kartor och verklighet' }
	},
	garden: { route: '/garden', label: { en: 'Inquiry Garden', sv: 'Utforskandets trädgård' } },
	living: { route: '/garden/living', label: { en: 'Living Questions', sv: 'Levande frågor' } },
	possibilities: {
		route: '/garden/possibilities',
		label: { en: 'Possibilities', sv: 'Möjligheter' }
	}
};

/** Visible label for the "related pages" landmark. */
export const relatedLabel: Record<Language, string> = {
	en: 'Related pages',
	sv: 'Relaterade sidor'
};
