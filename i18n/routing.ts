import { defineRouting } from 'next-intl/routing';

export const SUPPORTED_LOCALES = [
    'en',
    'ru',
    'uk',
    'pl',
    'sr',
    'de',
    'fr',
    'es',
    'it',
    'pt',
    'lt',
    'lv',
    'tr',
    'kk',
    'hi',
    'ja',
    'zh',
    'ko',
    'ar',
] as const;

export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

export const routing = defineRouting({
    locales: SUPPORTED_LOCALES,
    defaultLocale: 'en',
});
