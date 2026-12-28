import type { Metadata } from 'next';
import { SkeletonImage } from '@/components/SkeletonImage';
import Link from 'next/link';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { Container } from '@/components/Container';
import { SectionHeader } from '@/components/SectionHeader';
import { DepartmentCard } from '@/components/DepartmentCard';
import { EditorialReveal } from '@/components/EditorialReveal';
import { PillarIcon } from '@/components/PillarIcon';
import { CalloutBanner } from '@/components/CalloutBanner';
import {
  BRAND_PILLARS,
  CORPORATE_INTRO,
  HOME_HERO,
  SEASONAL_HIGHLIGHT,
  SITE_CONFIG,
} from '@/data/site';
import { DEPARTMENTS } from '@/data/departments';
import { SAMPLE_STORES } from '@/data/stores';

export const metadata: Metadata = {
  title: `${SITE_CONFIG.brandName} — Fresh everyday essentials, close to home`,
  description: SITE_CONFIG.siteDescription,
};

export default function HomePage() {
  return (
    <>
      {/* Hero section */}
      <section className="bg-editorial-grid relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="animate-soft-rise lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#14583F]/20 bg-[#FFFDF8] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#14583F] shadow-sm">
                <span
                  className="h-2 w-2 rounded-full bg-[#FFBF38]"
                  aria-hidden="true"
                />
                {HOME_HERO.eyebrow}
              </p>

              <h1 className="mt-6 font-display text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#192E25] sm:text-5xl lg:text-[3.65rem]">
                Fresh everyday essentials,{' '}
                <span className="mango-underline">close to home.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#44584F] sm:text-[1.15rem]">
                {HOME_HERO.supportingText}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={HOME_HERO.primaryCta.href}
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#14583F] px-7 text-base font-bold text-[#FFFAEF] shadow-[0_14px_28px_-14px_rgba(20,88,63,0.55)] transition-colors duration-200 hover:bg-[#0E402D]"
                >
                  <MapPin className="h-4 w-4 text-[#FFBF38]" aria-hidden="true" />
                  {HOME_HERO.primaryCta.label}
                </Link>
                <Link
                  href={HOME_HERO.secondaryCta.href}
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-[#14583F]/25 bg-[#FFFDF8] px-7 text-base font-bold text-[#14583F] transition-colors duration-200 hover:border-[#14583F] hover:bg-[#EAF2EE]"
                >
                  {HOME_HERO.secondaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E7DDC4] pt-6 text-sm font-medium text-[#44584F]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#14583F]" aria-hidden="true" />
                  6 Core Departments
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFBF38]" aria-hidden="true" />
                  Editorial Brand Experience
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B63824]" aria-hidden="true" />
                  In-Store First
                </span>
              </div>
            </div>

            <div className="animate-soft-rise lg:col-span-6">
              <div className="relative">
                {/* Soft decorative backing card for subtle spatial depth */}
                <div
                  className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full rounded-[2.25rem] border border-[#FFBF38]/40 bg-[#FFF2CC]/55 sm:block"
                  aria-hidden="true"
                />
                <div className="image-frame relative aspect-[16/10] w-full rounded-[2rem] shadow-[0_28px_60px_-32px_rgba(25,46,37,0.28)]">
                  <SkeletonImage
                    src={HOME_HERO.imageSrc}
                    alt={HOME_HERO.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div className="glass-pill mt-4 rounded-2xl border border-[#E7DDC4] p-4 shadow-[0_18px_40px_-24px_rgba(25,46,37,0.2)] sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-xs sm:p-5">
                  <p className="font-display text-sm font-extrabold text-[#14583F]">
                    {HOME_HERO.captionTitle}
                  </p>
                  <p className="mt-1 text-sm leading-snug text-[#44584F]">
                    {HOME_HERO.captionText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Corporate introduction */}
      <section className="bg-paper-tint border-y border-[#E7DDC4]/80 py-16 sm:py-24">
        <Container>
          <EditorialReveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#14583F]/15 bg-[#EAF2EE] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#14583F]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#FFBF38]"
                    aria-hidden="true"
                  />
                  {CORPORATE_INTRO.eyebrow}
                </p>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] text-[#192E25] sm:text-4xl">
                  {CORPORATE_INTRO.heading}
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#44584F] sm:text-[1.0625rem] lg:col-span-6">
                {CORPORATE_INTRO.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <Link
                  href="/about/"
                  className="inline-flex min-h-[44px] items-center gap-2 pt-2 text-sm font-bold text-[#14583F] transition-colors duration-200 hover:text-[#0E402D]"
                >
                  Learn more about Ashritha Supermarket
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {CORPORATE_INTRO.highlights.map((item) => (
                <div
                  key={item.label}
                  className="surface-card rounded-[1.5rem] p-6"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#14583F]">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-extrabold text-[#192E25]">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#44584F]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </EditorialReveal>
        </Container>
      </section>

      {/* Core departments preview */}
      <section className="py-16 sm:py-24">
        <Container>
          <EditorialReveal>
            <SectionHeader
              eyebrow="Core Departments"
              title="Six thoughtfully organised aisles"
              description="Explore the everyday grocery and home care departments that bring warmth and structure to Ashritha Supermarket."
              action={
                <Link
                  href="/departments/"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#14583F]/25 bg-[#FFFDF8] px-6 text-sm font-bold text-[#14583F] transition-colors duration-200 hover:border-[#14583F] hover:bg-[#EAF2EE]"
                >
                  Explore all departments
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {DEPARTMENTS.map((department) => (
                <DepartmentCard key={department.id} department={department} />
              ))}
            </div>
          </EditorialReveal>
        </Container>
      </section>

      {/* Brand pillars */}
      <section className="bg-paper-tint border-y border-[#E7DDC4]/80 py-16 sm:py-24">
        <Container>
          <EditorialReveal>
            <SectionHeader
              eyebrow="The Experience"
              title="Welcoming by design"
              description="Every detail is shaped around clarity, comfort, and calm neighbourhood hospitality — without cluttered signage or promotional noise."
              align="center"
            />

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
                  <p className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#14583F]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#FFBF38]"
                      aria-hidden="true"
                    />
                    {pillar.note}
                  </p>
                </article>
              ))}
            </div>
          </EditorialReveal>
        </Container>
      </section>

      {/* Static editorial kitchen inspiration highlight */}
      <section className="py-16 sm:py-24">
        <Container>
          <EditorialReveal>
            <div className="surface-card overflow-hidden rounded-[2.25rem]">
              <div className="grid items-center lg:grid-cols-12">
                <div className="relative aspect-[4/3] w-full bg-[#F7F0DF] lg:col-span-6 lg:aspect-auto lg:min-h-[420px]">
                  <SkeletonImage
                    src={SEASONAL_HIGHLIGHT.imageSrc}
                    alt={SEASONAL_HIGHLIGHT.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-7 sm:p-10 lg:col-span-6 lg:p-14">
                  <p className="inline-flex items-center gap-2 rounded-full bg-[#FFF2CC] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#192E25]">
                    <Sparkles className="h-3.5 w-3.5 text-[#B63824]" aria-hidden="true" />
                    {SEASONAL_HIGHLIGHT.eyebrow}
                  </p>
                  <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] text-[#192E25] sm:text-4xl">
                    {SEASONAL_HIGHLIGHT.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#44584F] sm:text-[1.0625rem]">
                    {SEASONAL_HIGHLIGHT.summary}
                  </p>
                  <Link
                    href={SEASONAL_HIGHLIGHT.cta.href}
                    className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#14583F] px-6 text-sm font-bold text-[#FFFAEF] transition-colors duration-200 hover:bg-[#0E402D]"
                  >
                    {SEASONAL_HIGHLIGHT.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </EditorialReveal>
        </Container>
      </section>

      {/* Featured sample stores preview */}
      <section className="bg-paper-tint border-y border-[#E7DDC4]/80 py-16 sm:py-24">
        <Container>
          <EditorialReveal>
            <SectionHeader
              eyebrow="Store Directory Preview"
              title="Neighbourhood locations"
              description="Fictional sample store entries are shown below for layout review until verified Ashritha Supermarket addresses and hours are supplied."
              action={
                <Link
                  href="/stores/"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#14583F] px-6 text-sm font-bold text-[#FFFAEF] transition-colors duration-200 hover:bg-[#0E402D]"
                >
                  Open store directory
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SAMPLE_STORES.map((store) => (
                <article
                  key={store.id}
                  className="surface-card surface-card-interactive flex flex-col rounded-[1.85rem] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#FFBF38]/60 bg-[#FFF2CC] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#192E25]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#B63824]"
                        aria-hidden="true"
                      />
                      {store.badge}
                    </span>
                    <span className="text-sm font-semibold text-[#14583F]">
                      {store.area}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#192E25]">
                    {store.name}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#44584F]">
                    {store.summary}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-[#E7DDC4] pt-4 text-sm">
                    <span className="text-[#44584F]">Details pending verification</span>
                    <Link
                      href="/stores/"
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-bold text-[#14583F] transition-colors duration-200 hover:text-[#0E402D]"
                    >
                      View entry
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </EditorialReveal>
        </Container>
      </section>

      {/* Visit us / assistance banner */}
      <CalloutBanner
        eyebrow="Visit Us"
        title="Planning a stop at Ashritha Supermarket?"
        description="Browse our store directory preview or read our customer assistance guidance for upcoming verified contact details."
        primaryCta={{ label: 'Find a store', href: '/stores/' }}
        secondaryCta={{ label: 'Customer assistance', href: '/contact/' }}
      />
    </>
  );
}
