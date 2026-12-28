'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { BrandMark } from './BrandMark';
import { Container } from './Container';

function normalizePath(value: string): string {
  if (!value || value === '/') return '/';
  return value.endsWith('/') ? value : `${value}/`;
}

export function Header() {
  const pathname = usePathname() ?? '/';
  const normalizedCurrent = normalizePath(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [normalizedCurrent]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    firstLinkRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'glass-nav border-b border-[#E7DDC4]'
          : 'bg-[#FFFAEF]/95 border-b border-[#E7DDC4]/60'
      }`}
    >
      <Container className="flex h-[4.75rem] items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-xl pr-2 transition-opacity duration-200 hover:opacity-85"
          aria-label="Ashritha Supermarket — Home"
        >
          <BrandMark />
        </Link>

        {/* Desktop primary navigation — 6 corporate links */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {SITE_CONFIG.primaryNav.map((item) => {
              const active = normalizedCurrent === normalizePath(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative inline-flex min-h-[44px] items-center rounded-full px-4 text-[0.95rem] font-semibold transition-colors duration-200 ${
                      active
                        ? 'bg-[#14583F] text-[#FFFAEF]'
                        : 'text-[#192E25] hover:bg-[#EAF2EE] hover:text-[#14583F]'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop subtle right identity badge */}
        <div className="hidden lg:flex lg:items-center lg:gap-3">
          <Link
            href="/stores/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#14583F]/20 bg-[#FFFDF8] px-4 text-sm font-bold text-[#14583F] transition-colors duration-200 hover:border-[#14583F] hover:bg-[#EAF2EE]"
          >
            <MapPin className="h-4 w-4 text-[#B63824]" aria-hidden="true" />
            Find a store
          </Link>
        </div>

        {/* Mobile shortcut + accessible menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href={SITE_CONFIG.mobileShortcut.href}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#14583F]/20 bg-[#FFFDF8] px-3.5 text-sm font-bold text-[#14583F] transition-colors duration-200 hover:bg-[#EAF2EE]"
          >
            <MapPin className="h-4 w-4 text-[#B63824]" aria-hidden="true" />
            {SITE_CONFIG.mobileShortcut.label}
          </Link>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#E7DDC4] bg-[#FFFDF8] text-[#14583F] transition-colors duration-200 hover:bg-[#EAF2EE]"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile navigation drawer */}
      {menuOpen ? (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 top-[4.75rem] z-30 bg-[#192E25]/25 backdrop-blur-[2px]"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id={menuId}
            aria-label="Mobile"
            className="relative z-40 border-t border-[#E7DDC4] bg-[#FFFAEF] shadow-[0_24px_48px_-20px_rgba(25,46,37,0.22)]"
          >
            <Container className="py-5">
              <ul className="flex flex-col gap-1.5">
                {SITE_CONFIG.primaryNav.map((item, idx) => {
                  const active = normalizedCurrent === normalizePath(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        ref={idx === 0 ? firstLinkRef : undefined}
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={`flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-base font-bold transition-colors duration-200 ${
                          active
                            ? 'bg-[#14583F] text-[#FFFAEF]'
                            : 'text-[#192E25] hover:bg-[#EAF2EE] hover:text-[#14583F]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active ? (
                          <span
                            className="h-2 w-2 rounded-full bg-[#FFBF38]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-5 border-t border-[#E7DDC4] pt-4 text-sm font-medium text-[#44584F]">
                {SITE_CONFIG.groupLine}
              </p>
            </Container>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
