import type { Metadata } from 'next';
import { SkeletonImage } from '@/components/SkeletonImage';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/Container';
import { NoticeBanner } from '@/components/NoticeBanner';
import { CalloutBanner } from '@/components/CalloutBanner';
import { SITE_CONFIG } from '@/data/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Ashritha Supermarket, part of Ashritha Group — our brand purpose, core departments, and calm neighbourhood experience.',
};

const QUICK_LINKS = [
  {
    title: 'Core Departments',
    description: 'Overview of Produce, Rice and pulses, Dairy, Cooking essentials, Snacks, and Home care.',
    href: '/departments/',
  },
  {
    title: 'In-Store Experience',
    description: 'How our calm store atmosphere and everyday kitchen stories come together.',
    href: '/experience/',
  },
  {
    title: 'Store Directory',
    description: 'Preview our informational multi-store directory featuring sample entries.',
    href: '/stores/',
  },
  {
    title: 'Contact & Privacy',
    description: 'Read our customer assistance guidance and draft static-site privacy notice.',
    href: '/privacy/',
  },
] as const;

export default function AboutPage() {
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
              {SITE_CONFIG.groupLine}
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#192E25] sm:text-5xl">
              About Ashritha Supermarket.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#44584F]">
              A fresh, welcoming neighbourhood supermarket brand — presented as part of the
              Ashritha Group family.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="image-frame relative aspect-[16/10] w-full rounded-[2rem]">
                <SkeletonImage
                  src="/images/experience-aisles.webp"
                  alt="Airy sunlit interior of a modern neighbourhood grocery store with light timber shelving and warm terrazzo flooring."
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] text-[#192E25] sm:text-4xl">
                Our brand purpose
              </h2>
              <p className="text-base leading-relaxed text-[#44584F] sm:text-[1.0625rem]">
                Ashritha Supermarket is built around a simple idea: everyday grocery visits
                should feel calm, welcoming, and close to home. As part of Ashritha Group,
                our brand prioritises clear organisation across core departments and a warm,
                approachable store environment.
              </p>
              <p className="text-base leading-relaxed text-[#44584F] sm:text-[1.0625rem]">
                This website introduces who we are, highlights the six departments that
                shape our aisles, and helps visitors locate physical stores. It is
                intentionally informational — leaving shopping itself for an unhurried
                in-store visit.
              </p>

              <NoticeBanner title="Editorial note" tone="leaf">
                Company history, milestones, leadership details, certifications, and
                verified brand copy will be added once formally supplied by Ashritha Group.
              </NoticeBanner>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-paper-tint border-y border-[#E7DDC4]/80 py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-[#192E25]">
            Explore Ashritha Supermarket
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group surface-card surface-card-interactive flex h-full flex-col rounded-[1.75rem] p-6"
              >
                <h3 className="font-display text-xl font-extrabold text-[#192E25] transition-colors duration-200 group-hover:text-[#14583F]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#44584F]">
                  {item.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-[#14583F]">
                  Visit page
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CalloutBanner
        eyebrow="Find Us"
        title="Discover our neighbourhood stores"
        description="Browse the store directory preview or review customer assistance guidance."
        primaryCta={{ label: 'Find a store', href: '/stores/' }}
        secondaryCta={{ label: 'Contact guidance', href: '/contact/' }}
      />
    </>
  );
}
