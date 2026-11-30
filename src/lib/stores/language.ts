import { writable } from 'svelte/store';
export type Language = 'en' | 'sv';
// Only the browser changes this store. SSR always begins in English.
export const language = writable<Language>('en');
