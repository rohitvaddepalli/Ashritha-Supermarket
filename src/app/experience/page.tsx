import type { Metadata } from 'next';
import { SkeletonImage } from '@/components/SkeletonImage';
import Link from 'next/link';
import { ArrowRight, LayoutGrid, Sparkles, Sun } from 'lucide-react';
import { Container } from '@/components/Container';
import { SectionHeader } from '@/components/SectionHeader';
import { StoryCard } from '@/components/StoryCard';
import { CalloutBanner } from '@/components/CalloutBanner';
import {
  EXPERIENCE_HERO,
  KITCHEN_STORIES,
  QUALITY_STANDARDS,
} from '@/data/experience';
import { BRAND_PILLARS } from '@/data/site';
import { PillarIcon } from '@/components/PillarIcon';

export const metadata: Metadata = {
  title: 'In-Store Experience',
  description:
    'Discover the calm atmosphere, placeholder freshness standards, and everyday South Indian kitchen stories celebrated at Ashritha Supermarket.',
};

export default function ExperiencePage() {
  return (
    <>
      <section className="bg-editorial-grid border-b border-[#E7DDC4]/80 py-14 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#14583F]/15 bg-[#EAF2EE] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#14583F]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#FFBF38]"
                  aria-hidden="true"
                />
                {EXPERIENCE_HERO.eyebrow}
              </p>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#192E25] sm:text-5xl">
                {EXPERIENCE_HERO.headline}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#44584F]">
                {EXPERIENCE_HERO.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  href="/stores/"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#14583F] px-6 text-sm font-bold text-[#FFFAEF] transition-colors duration-200 hover:bg-[#0E402D]"
                >
                  Find a store
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#kitchen-stories"
                  className="inline-flex min-h-[48px] items-center rounded-full border border-[#14583F]/25 bg-[#FFFDF8] px-6 text-sm font-bold text-[#14583F] transition-colors duration-200 hover:border-[#14583F] hover:bg-[#EAF2EE]"
                >
                  Kitchen stories
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="image-frame relative aspect-[16/10] w-full rounded-[2rem] shadow-[0_24px_56px_-30px_rgba(25,46,37,0.24)]">
                <SkeletonImage
                  src={EXPERIENCE_HERO.imageSrc}
                  alt={EXPERIENCE_HERO.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Brand atmosphere pillars */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="Store Atmosphere"
            title="Four quiet principles"
            description="Our intended neighbourhood experience focuses on calm spaces, intuitive layout, and genuine warmth."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="surface-card flex h-full flex-col rounded-[1.75rem] p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2EE] text-[#14583F]">
                  <PillarIcon name={pillar.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-extrabold text-[#192E25]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#44584F]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Quality & freshness standards (honest placeholder copy) */}
      <section className="bg-paper-tint border-y border-[#E7DDC4]/80 py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="Quality & Standards"
            title="Thoughtful store standards"
            description="Designed around calm spaces, thoughtful shelf presentation, and everyday ease for neighbourhood visits."
          />

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E7DDC4] bg-[#FFFDF8] px-4 py-2 text-sm font-semibold text-[#192E25]">
              <Sun className="h-4 w-4 text-[#14583F]" aria-hidden="true" />
              Natural daylight feel
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E7DDC4] bg-[#FFFDF8] px-4 py-2 text-sm font-semibold text-[#192E25]">
              <LayoutGrid className="h-4 w-4 text-[#14583F]" aria-hidden="true" />
              Clear department rhythm
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E7DDC4] bg-[#FFFDF8] px-4 py-2 text-sm font-semibold text-[#192E25]">
              <Sparkles className="h-4 w-4 text-[#14583F]" aria-hidden="true" />
              Calm, uncluttered signage
            </span>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {QUALITY_STANDARDS.map((item, idx) => (
              <article
                key={item.id}
                className="surface-card flex h-full flex-col rounded-[1.75rem] p-7"
              >
                <span className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-[#14583F]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-[#192E25]">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#44584F]">
                  {item.description}
                </p>
                <p className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#14583F]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#FFBF38]"
                    aria-hidden="true"
                  />
                  {item.statusNote}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Everyday kitchen inspiration — purely editorial */}
      <section id="kitchen-stories" className="scroll-mt-24 py-16 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Kitchen Stories"
            title="Everyday home dishes we celebrate"
            description="Simple, warm reflections on familiar family meals — told purely as editorial storytelling, without checklists, quantities, or pricing."
            align="center"
          />

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {KITCHEN_STORIES.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </Container>
      </section>

      <CalloutBanner
        eyebrow="Visit Us"
        title="Ready to plan an in-person visit?"
        description="Explore the informational store directory preview or browse all six core departments."
        primaryCta={{ label: 'Find a store', href: '/stores/' }}
        secondaryCta={{ label: 'View departments', href: '/departments/' }}
      />
    </>
  );
}
