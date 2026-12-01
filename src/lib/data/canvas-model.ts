import data from './distinction-lab.json';
import type { Language } from '../stores/language';

export type Judgment = '?' | 'y' | 'n';
/** `preset` is the index of the example in its preset, or null when the user added it. */
export type Example = { id: number; text: string; a: Judgment; b: Judgment; preset: number | null };
export type Canvas = { a: string; b: string; ca: string; cb: string; examples: Example[] };
export type Region = 'onlyA' | 'onlyB' | 'both' | 'neither' | 'pending';

export const regions: Region[] = ['onlyA', 'both', 'onlyB', 'neither', 'pending'];
export const judgments: Judgment[] = ['?', 'y', 'n'];

export function region(e: Pick<Example, 'a' | 'b'>): Region {
	if (e.a === '?' || e.b === '?') return 'pending';
	if (e.a === 'y') return e.b === 'y' ? 'both' : 'onlyA';
	return e.b === 'y' ? 'onlyB' : 'neither';
}

function presetOf(id: string, lang: Language) {
	return data[lang].presets.find((p) => p.id === id);
}

/** Creates a canvas from a preset (or an empty "custom" canvas). */
export function makeCanvas(id: string, lang: Language, newId: () => number): Canvas {
	const p = presetOf(id, lang);
	if (!p) {
		return {
			a: '',
			b: '',
			ca: '',
			cb: '',
			examples: [{ id: newId(), text: '', a: '?', b: '?', preset: null }]
		};
	}
	return {
		a: p.a,
		b: p.b,
		ca: p.ca,
		cb: p.cb,
		examples: p.examples.map((text, i) => ({ id: newId(), text, a: '?', b: '?', preset: i }))
	};
}

/**
 * Re-renders unmodified preset text in another language.
 *
 * A field is translated only if it still equals the preset text in the language
 * we are leaving. Anything the user typed or edited, every judgment, every id and
 * every user-added example is kept exactly as it is.
 */
export function translateCanvas(
	canvas: Canvas,
	presetId: string,
	from: Language,
	to: Language
): Canvas {
	const src = presetOf(presetId, from);
	const dst = presetOf(presetId, to);
	if (!src || !dst || from === to) return canvas;
	const swap = (value: string, a: string, b: string) => (value === a ? b : value);
	return {
		a: swap(canvas.a, src.a, dst.a),
		b: swap(canvas.b, src.b, dst.b),
		ca: swap(canvas.ca, src.ca, dst.ca),
		cb: swap(canvas.cb, src.cb, dst.cb),
		examples: canvas.examples.map((e) =>
			e.preset !== null && e.text === src.examples[e.preset] && dst.examples[e.preset] !== undefined
				? { ...e, text: dst.examples[e.preset] }
				: e
		)
	};
}

/** Clears both judgments of one example so it can be reconsidered. */
export function reconsider(e: Example): Example {
	return { ...e, a: '?', b: '?' };
}

/**
 * Compares a saved snapshot with the current canvas. Examples are matched by id,
 * so editing an example's wording is not counted as removing and adding it.
 */
export function compareCanvases(saved: Canvas, current: Canvas) {
	const filled = (list: Example[]) => list.filter((e) => e.text.trim());
	const before = new Map(filled(saved.examples).map((e) => [e.id, e]));
	const now = filled(current.examples);
	const compared = now.filter((e) => before.has(e.id));
	const changed = compared.filter((e) => {
		const s = before.get(e.id)!;
		return s.a !== e.a || s.b !== e.b;
	});
	const added = now.filter((e) => !before.has(e.id));
	const removed = [...before.values()].filter((s) => !now.some((e) => e.id === s.id));
	return { compared, changed, added, removed };
}
