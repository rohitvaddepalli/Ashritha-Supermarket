import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Compass, MapPin, Store } from 'lucide-react';
import { Container } from '@/components/Container';
import { StoreDirectory } from '@/components/StoreDirectory';
import { SAMPLE_STORES } from '@/data/stores';

export const metadata: Metadata = {
  title: 'Store Directory',
  description:
    'Browse the informational Ashritha Supermarket store directory preview. Search and filter fictional sample entries by name or area.',
};

export default function StoresPage() {
  return (
    <>
      <section className="bg-editorial-grid border-b border-[#E7DDC4]/80 py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#14583F]/15 bg-[#EAF2EE] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#14583F]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#FFBF38]"
                aria-hidden="true"
              />
              Store Directory
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#192E25] sm:text-5xl">
              Find an Ashritha Supermarket near you.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#44584F]">
              Search or filter our neighbourhood store entries by name or area. For this
              preview edition, two fictional sample locations are shown to demonstrate the
              directory layout.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-[#E7DDC4] bg-[#FFFDF8] px-5 py-4 text-sm font-medium text-[#44584F]">
            <span className="inline-flex items-center gap-2 text-[#192E25]">
              <Store className="h-4 w-4 text-[#14583F]" aria-hidden="true" />
              2 sample locations shown
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#14583F]" aria-hidden="true" />
              Filter by neighbourhood area
            </span>
            <span className="inline-flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#14583F]" aria-hidden="true" />
              Verified addresses coming at launch
            </span>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <StoreDirectory stores={SAMPLE_STORES} />

          <div className="surface-card mt-12 flex flex-col gap-6 rounded-[2rem] bg-[#F7F0DF] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-extrabold text-[#192E25]">
                Need store assistance?
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#44584F]">
                Visit our Contact &amp; Assistance page for general help topics and updates
                on when verified contact channels will be published.
              </p>
            </div>
            <Link
              href="/contact/"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#14583F] px-6 text-sm font-bold text-[#FFFAEF] transition-colors duration-200 hover:bg-[#0E402D]"
            >
              Customer assistance
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
