'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface NavLink {
  label: string;
  href: string;
}

interface NavigationProps {
  brandName: string;
  brandSub: string;
  links: NavLink[];
  ctaLabel: string;
}

export function Navigation({
  brandName,
  brandSub,
  links,
  ctaLabel,
}: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navClass = [
    'fixed top-0 left-0 right-0 z-[var(--z-top)] transition-colors duration-[var(--duration-base)] ease-[var(--ease-color)]',
    scrolled
      ? 'bg-[var(--color-canvas)] shadow-[var(--shadow-sm)]'
      : 'bg-transparent',
  ].join(' ');

  const textColorClass = scrolled ? 'text-[var(--color-ink)]' : 'text-[var(--color-canvas)]';
  const focusRingClass = scrolled
    ? 'focus-visible:ring-[var(--color-leaf-500)]'
    : 'focus-visible:ring-[var(--color-canvas)]';

  return (
    <>
      <header className={navClass} role="banner">
        <nav
          className="mx-auto flex h-[var(--spacing-2xl)] max-w-[var(--container-wide)] items-center justify-between px-[var(--spacing-xl)]"
          aria-label="Navegación principal"
        >
          <Link
            href="/"
            className="flex flex-col leading-none no-underline"
            aria-label={`${brandName} — Inicio`}
          >
            <span className={`font-display text-lg font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] ${textColorClass}`}>
              {brandName}
            </span>
            <span className={`font-mono text-[10px] tracking-[var(--tracking-extra-wide)] ${textColorClass} opacity-70`}>
              {brandSub}
            </span>
          </Link>

          <ul className="hidden items-center gap-[var(--spacing-xl)] lg:flex" role="list">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`font-body text-sm font-[var(--font-weight-medium)] ${textColorClass} transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-leaf-300)] focus-visible:outline-none focus-visible:ring-2 ${focusRingClass} focus-visible:ring-offset-1`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-[var(--spacing-md)] lg:flex">
            <a
              href="#reservas"
              className="inline-flex items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-cta-primary-bg)] px-[var(--spacing-lg)] py-[var(--spacing-2xs)] font-body text-sm font-[var(--font-weight-semibold)] text-[var(--color-cta-primary-fg)] transition-transform duration-[var(--duration-instant)] hover:bg-[var(--color-leaf-300)] active:scale-[0.97]"
            >
              {ctaLabel}
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className={`flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] ${textColorClass} lg:hidden`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-[var(--z-overlay)] bg-[var(--color-leaf-900)] pt-[var(--spacing-2xl)]"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
        >
          <nav className="mx-auto flex h-full max-w-[var(--container-content)] flex-col px-[var(--spacing-xl)] pt-[var(--spacing-3xl)]">
            <div className="mb-[var(--spacing-2xl)] flex items-center justify-between">
              <Link
                href="/"
                className="flex flex-col leading-none no-underline"
                onClick={() => setMenuOpen(false)}
                aria-label={`${brandName} — Inicio`}
              >
                <span className="font-display text-lg font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-canvas)]">
                  {brandName}
                </span>
                <span className="font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-canvas)] opacity-70">
                  {brandSub}
                </span>
              </Link>

              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-canvas)]"
                aria-expanded={false}
                aria-controls="mobile-menu"
                aria-label="Cerrar menú"
                onClick={() => setMenuOpen(false)}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <ul ref={menuRef} className="flex flex-col gap-[var(--spacing-lg)]" role="list">
              {links.map((link, i) => (
                <li
                  key={link.href}
                  style={{ animationDelay: `${i * 60}ms` }}
                  className="opacity-0"
                  data-mobile-nav-item
                >
                  <a
                    href={link.href}
                    className="block font-display text-3xl font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-canvas)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-leaf-300)]"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto pb-[var(--spacing-2xl)]">
              <a
                href="#reservas"
                className="inline-flex items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-cta-primary-bg)] px-[var(--spacing-xl)] py-[var(--spacing-sm)] font-body text-base font-[var(--font-weight-semibold)] text-[var(--color-cta-primary-fg)] transition-transform duration-[var(--duration-instant)] active:scale-[0.97]"
                onClick={() => setMenuOpen(false)}
              >
                {ctaLabel}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
