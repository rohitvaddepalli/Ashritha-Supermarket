import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';
import { BrandMark } from './BrandMark';
import { Container } from './Container';

export function Footer() {
  return (
    <footer className="mt-auto bg-[#14583F] text-[#FFFAEF]">
      <div className="border-t border-[#FFBF38]/35">
        <Container className="py-14 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center rounded-xl transition-opacity duration-200 hover:opacity-90"
                aria-label="Ashritha Supermarket — Home"
              >
                <BrandMark tone="light" showGroup />
              </Link>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#FFFAEF]/85">
                {SITE_CONFIG.tagline} Explore our six core departments, discover our in-store
                experience, and preview our neighbourhood store directory.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#FFBF38]/35 bg-[#0E402D] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FFBF38]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#FFBF38]"
                  aria-hidden="true"
                />
                {SITE_CONFIG.groupLine}
              </div>
            </div>

            <div className="lg:col-span-4">
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#FFBF38]">
                Explore
              </h2>
              <nav aria-label="Footer" className="mt-4">
                <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
                  {SITE_CONFIG.footerNav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-[44px] items-center text-base font-medium text-[#FFFAEF]/90 transition-colors duration-200 hover:text-[#FFBF38]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#FFBF38]">
                Website Scope
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FFFAEF]/80">
                Informational brand website only. No online ordering, live pricing, accounts, or
                browser storage are used on this site.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-[#FFFAEF]/15 pt-7 text-sm text-[#FFFAEF]/78 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName}. {SITE_CONFIG.groupLine}.
            </p>
            <p className="text-xs leading-relaxed text-[#FFFAEF]/72 sm:text-right">
              Sample entries &amp; draft notices shown pending verified client inputs.
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
