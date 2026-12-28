import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/Container';
import { NoticeBanner } from '@/components/NoticeBanner';

export const metadata: Metadata = {
  title: 'Privacy Notice (Draft)',
  description:
    'Draft static-site privacy notice for the informational Ashritha Supermarket brand website.',
};

const POLICY_SECTIONS = [
  {
    title: '1. Purely informational static website',
    body: 'This website is published solely to introduce Ashritha Supermarket (part of Ashritha Group), highlight core grocery departments, and share sample store directory information. It operates entirely as static files without a backend server, database, or customer account system.',
  },
  {
    title: '2. No personal information collected or transmitted',
    body: 'There are no registration forms, logins, checkout flows, contact submission forms, chatbots, or newsletters on this website. We do not collect, store, process, or transmit personal data through this site.',
  },
  {
    title: '3. No browser storage, tracking, or analytics',
    body: 'This site does not use shopping-list storage, browser local storage, session storage, tracking cookies, advertising pixels, or third-party analytics scripts. Search and area filters in the Store Directory run purely in temporary page memory and clear when you leave or refresh the page.',
  },
  {
    title: '4. Fonts and media assets',
    body: 'All typography and editorial images are bundled locally with the static website so pages do not rely on external font CDNs or third-party tracking requests when viewed.',
  },
  {
    title: '5. Draft status and updates',
    body: 'This notice is a preliminary draft prepared for preview review. An approved, legally reviewed privacy policy supplied by Ashritha Supermarket / Ashritha Group should replace this draft before public publication.',
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-editorial-grid border-b border-[#E7DDC4]/80 py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#B63824]/25 bg-[#F9EAE7] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#B63824]">
              Draft Notice
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#192E25] sm:text-5xl">
              Privacy Notice
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#44584F]">
              Plain-language disclosures describing how this static, informational brand
              website operates.
            </p>
          </div>

          <div className="mt-8 max-w-3xl">
            <NoticeBanner title="Draft pending approval" tone="leaf">
              This privacy notice is unapproved draft copy for the preview build and must be
              replaced with the official policy approved by Ashritha Group prior to launch.
            </NoticeBanner>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-6">
            {POLICY_SECTIONS.map((section) => (
              <article
                key={section.title}
                className="surface-card rounded-[1.75rem] p-6 sm:p-8"
              >
                <h2 className="font-display text-2xl font-extrabold text-[#192E25]">
                  {section.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#44584F]">
                  {section.body}
                </p>
              </article>
            ))}

            <div className="pt-4">
              <Link
                href="/"
                className="inline-flex min-h-[46px] items-center rounded-full bg-[#14583F] px-6 text-sm font-bold text-[#FFFAEF] transition-colors duration-200 hover:bg-[#0E402D]"
              >
                Return to homepage
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
