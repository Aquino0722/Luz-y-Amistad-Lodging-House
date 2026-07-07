'use client';

import { useState } from 'react';
import { FadeIn } from './FadeIn';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <dl className="flex flex-col divide-y divide-[var(--color-stone-300)]">
      {items.map((item, i) => (
        <FadeIn key={i} delay={i * 40}>
          <div>
            <dt>
              <button
                type="button"
                className="flex w-full items-center justify-between py-[var(--spacing-xl)] text-left"
                aria-expanded={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-display text-[var(--text-lg)] font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-xl)]">
                  {item.question}
                </span>
                <span
                  className="ml-[var(--spacing-md)] flex h-6 w-6 flex-shrink-0 items-center justify-center text-[var(--color-leaf-500)] transition-transform duration-[var(--duration-base)]"
                  aria-hidden="true"
                  style={{ transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)' }}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M7 1v12M1 7h12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>
            </dt>
            <dd
              className="overflow-hidden text-[var(--text-sm)] leading-[1.7] text-[var(--color-fg-body)] transition-all duration-[var(--duration-base)]"
              style={{ maxHeight: openIndex === i ? '500px' : '0' }}
            >
              <p className="pb-[var(--spacing-xl)]">{item.answer}</p>
            </dd>
          </div>
        </FadeIn>
      ))}
    </dl>
  );
}
