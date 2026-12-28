import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from './Container';

interface CalloutBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function CalloutBanner({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: CalloutBannerProps) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[2.25rem] bg-[#14583F] px-7 py-12 text-[#FFFAEF] shadow-[0_24px_60px_-28px_rgba(20,88,63,0.45)] sm:px-12 sm:py-16">
          {/* Subtle decorative warm glow */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFBF38]/18 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-10 h-60 w-60 rounded-full bg-[#2F6C54]/55 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#FFBF38]/35 bg-[#0E402D] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#FFBF38]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#FFBF38]"
                  aria-hidden="true"
                />
                {eyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] leading-[1.15] sm:text-4xl">
                {title}
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-[#FFFAEF]/85 sm:text-[1.0625rem]">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href={primaryCta.href}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FFBF38] px-6 text-sm font-extrabold text-[#192E25] transition-colors duration-200 hover:bg-[#ffcf66]"
              >
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {secondaryCta ? (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex min-h-[48px] items-center rounded-full border border-[#FFFAEF]/35 bg-transparent px-6 text-sm font-bold text-[#FFFAEF] transition-colors duration-200 hover:border-[#FFFAEF] hover:bg-[#0E402D]"
                >
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
