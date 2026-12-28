import Link from 'next/link';
import { ArrowLeft, MapPin } from 'lucide-react';
import { Container } from '@/components/Container';

export default function NotFound() {
  return (
    <section className="bg-editorial-grid flex min-h-[65vh] items-center py-20">
      <Container>
        <div className="surface-card mx-auto max-w-2xl rounded-[2.25rem] px-7 py-14 text-center sm:px-12">
          <p className="inline-flex items-center rounded-full bg-[#F9EAE7] px-4 py-1 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#B63824]">
            Error 404
          </p>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-[-0.03em] text-[#192E25] sm:text-5xl">
            We couldn’t find that page.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#44584F]">
            The address you opened does not exist on the Ashritha Supermarket website. Use
            one of the links below to continue exploring.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#14583F] px-6 text-sm font-bold text-[#FFFAEF] transition-colors duration-200 hover:bg-[#0E402D]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
            <Link
              href="/stores/"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#14583F]/25 bg-[#FFFDF8] px-6 text-sm font-bold text-[#14583F] transition-colors duration-200 hover:bg-[#EAF2EE]"
            >
              <MapPin className="h-4 w-4 text-[#B63824]" aria-hidden="true" />
              Find a store
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
