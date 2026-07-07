export const defaultLocale = 'es' as const;
export const supportedLocales = ['es'] as const;
export type SupportedLocale = (typeof supportedLocales)[number];
