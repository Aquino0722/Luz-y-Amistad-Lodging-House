'use client';

import { useCallback } from 'react';

type Namespace<Keys extends string> = Record<string, Record<Keys, string>>;

export function createUseT<Keys extends string>(locale: string) {
  return function useT<const N extends Namespace<Keys>>(namespace: N) {
    const dict = namespace[locale] as N[typeof locale];

    const t = useCallback(
      (key: keyof N[typeof locale], vars?: Record<string, string>): string => {
        let value = dict[key as keyof typeof dict] as string | undefined;
        if (!value) {
          if (process.env.NODE_ENV === 'development') {
            console.warn(`Missing translation key: ${String(key)}`);
          }
          return String(key);
        }
        if (vars) {
          value = value.replace(/\{\{(\w+)\}\}/g, (_, name) => vars[name] ?? '');
        }
        return value;
      },
      [dict],
    );

    return t;
  };
}
