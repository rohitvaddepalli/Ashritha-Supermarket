import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Compass, MapPin, Store } from 'lucide-react';
import { Container } from '@/components/Container';
import { PillarIcon } from '@/components/PillarIcon';
import { CLIENT_INPUT_CHECKLIST, HELP_TOPICS } from '@/data/stores';

export const metadata: Metadata = {
  title: 'Contact & Assistance',
  description:
    'Informational customer assistance and help topics for visiting Ashritha Supermarket. Verified contact details will be published prior to launch.',
};

export default function ContactPage() {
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
              Contact &amp; Assistance
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#192E25] sm:text-5xl">
              Here to help you plan your visit.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#44584F]">
              This page provides general guidance for visiting Ashritha Supermarket. It is
              strictly informational and does not include a contact form, chat widget, or
              backend lead-submission system.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            <Link
              href="/stores/"
              className="group surface-card surface-card-interactive flex items-center gap-4 rounded-2xl px-5 py-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2EE] text-[#14583F] transition-colors duration-200 group-hover:bg-[#14583F] group-hover:text-[#FFFAEF]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-base font-extrabold text-[#192E25]">
                  Store Directory
                </span>
                <span className="block text-sm text-[#44584F]">Browse locations</span>
              </span>
            </Link>

            <Link
              href="/departments/"
              className="group surface-card surface-card-interactive flex items-center gap-4 rounded-2xl px-5 py-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2EE] text-[#14583F] transition-colors duration-200 group-hover:bg-[#14583F] group-hover:text-[#FFFAEF]">
                <Store className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-base font-extrabold text-[#192E25]">
                  Departments
                </span>
                <span className="block text-sm text-[#44584F]">Six core aisles</span>
              </span>
            </Link>

            <Link
              href="/experience/"
              className="group surface-card surface-card-interactive flex items-center gap-4 rounded-2xl px-5 py-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2EE] text-[#14583F] transition-colors duration-200 group-hover:bg-[#14583F] group-hover:text-[#FFFAEF]">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-base font-extrabold text-[#192E25]">
                  In-Store Experience
                </span>
                <span className="block text-sm text-[#44584F]">Standards &amp; stories</span>
              </span>
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {HELP_TOPICS.map((topic) => (
              <article
                key={topic.id}
                className="surface-card flex flex-col rounded-[1.85rem] p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2EE] text-[#14583F]">
                  <PillarIcon name={topic.icon} className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-extrabold text-[#192E25]">
                  {topic.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#44584F]">
                  {topic.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="surface-card rounded-[2rem] p-7 sm:p-9 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#14583F]">
                Before Public Launch
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#192E25] sm:text-3xl">
                Client inputs requested before publication
              </h2>
              <ul className="mt-6 space-y-3.5">
                {CLIENT_INPUT_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base leading-relaxed text-[#44584F]"
                  >
                    <CheckCircle2
                      className="mt-1 h-5 w-5 shrink-0 text-[#14583F]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-[2rem] bg-[#14583F] p-7 text-[#FFFAEF] sm:p-9 lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FFBF38]">
                  Quick Access
                </p>
                <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
                  Browse the store directory
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#FFFAEF]/85">
                  Preview our multi-store directory layout featuring clearly marked sample
                  entries, search, and area filtering.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/stores/"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FFBF38] px-6 text-sm font-extrabold text-[#192E25] transition-colors duration-200 hover:bg-[#ffcf66]"
                >
                  Open store directory
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/privacy/"
                  className="inline-flex min-h-[48px] items-center rounded-full border border-[#FFFAEF]/35 px-5 text-sm font-bold text-[#FFFAEF] transition-colors duration-200 hover:bg-[#0E402D]"
                >
                  Privacy notice
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
