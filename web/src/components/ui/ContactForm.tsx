'use client';

import { useState } from 'react';
import { commonNamespace } from '@/i18n/namespaces/common';

const locale = 'es' as const;

export function ContactForm() {
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
  };

  return (
    <form className="flex flex-col gap-[var(--spacing-md)]" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className="mb-[var(--spacing-2xs)] block font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
          {commonNamespace[locale]['contact.form.name']}
        </label>
        <input
          id="name"
          type="text"
          name="name"
          required
          autoComplete="name"
          className="w-full rounded-[var(--radius-md)] border border-[var(--color-stone-300)] bg-[var(--color-canvas)] px-[var(--spacing-md)] py-[var(--spacing-sm)] text-[var(--text-base)] text-[var(--color-ink)] placeholder-[var(--color-stone-500)] outline-none transition-colors focus:border-[var(--color-leaf-500)]"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-[var(--spacing-2xs)] block font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
          {commonNamespace[locale]['contact.form.email']}
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          autoComplete="email"
          className="w-full rounded-[var(--radius-md)] border border-[var(--color-stone-300)] bg-[var(--color-canvas)] px-[var(--spacing-md)] py-[var(--spacing-sm)] text-[var(--text-base)] text-[var(--color-ink)] placeholder-[var(--color-stone-500)] outline-none transition-colors focus:border-[var(--color-leaf-500)]"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-[var(--spacing-2xs)] block font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
          {commonNamespace[locale]['contact.form.message']}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full resize-none rounded-[var(--radius-md)] border border-[var(--color-stone-300)] bg-[var(--color-canvas)] px-[var(--spacing-md)] py-[var(--spacing-sm)] text-[var(--text-base)] text-[var(--color-ink)] placeholder-[var(--color-stone-500)] outline-none transition-colors focus:border-[var(--color-leaf-500)]"
        />
      </div>
      <button
        type="submit"
        disabled={sending}
        className="self-start rounded-[var(--radius-pill)] bg-[var(--color-cta-primary-bg)] px-[var(--spacing-xl)] py-[var(--spacing-sm)] font-body text-sm font-[var(--font-weight-semibold)] text-[var(--color-cta-primary-fg)] transition-transform duration-[var(--duration-instant)] hover:bg-[var(--color-leaf-300)] active:scale-[0.97] disabled:opacity-60"
      >
        {sending
          ? commonNamespace[locale]['contact.form.sending']
          : commonNamespace[locale]['contact.form.send']}
      </button>
    </form>
  );
}
