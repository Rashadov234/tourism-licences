import { createContext, useContext } from 'react';
import site from './data/site.json';

/**
 * Languages and interface text. The content lives in src/data/site.json:
 *
 * languages  code (also the first part of every URL: /en/, /ar/), name as the language
 *            calls itself, direction (ltr or rtl), dateLocale for formatting dates
 * text       { key: { en, ar } }; `{name}` marks a value filled in by t()
 *
 * Texts about the data itself (charts, pages, categories) have JSON files of their own.
 */
export const LANGUAGES = Object.fromEntries(
  site.languages.map((language) => [language.code, language]),
);

export const DEFAULT_LANG = site.defaultLanguage;

/** Picks one language from an { en, ar } text. */
export const pick = (text, lang) => text[lang] ?? text[DEFAULT_LANG];

/** Interface text in the given language, with {placeholders} filled in from `vars`. */
export function translate(lang, key, vars = {}) {
  return pick(site.text[key], lang).replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
}

export const LangContext = createContext(DEFAULT_LANG);

/** The current language and a t(key, vars) bound to it. */
export function useI18n() {
  const lang = useContext(LangContext);
  return { lang, dir: LANGUAGES[lang].direction, t: (key, vars) => translate(lang, key, vars) };
}
