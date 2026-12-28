import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  action,
  className = '',
}: SectionHeaderProps) {
  const isCentered = align === 'center';
  const eyebrowClass =
    tone === 'dark'
      ? 'bg-[#FFBF38]/20 text-[#FFBF38] border-[#FFBF38]/35'
      : 'bg-[#EAF2EE] text-[#14583F] border-[#14583F]/15';
  const titleClass = tone === 'dark' ? 'text-[#FFFAEF]' : 'text-[#192E25]';
  const descClass = tone === 'dark' ? 'text-[#FFFAEF]/85' : 'text-[#44584F]';

  return (
    <div
      className={`flex flex-col gap-5 ${
        isCentered
          ? 'items-center text-center'
          : 'items-start md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={isCentered ? 'max-w-2xl' : 'max-w-2xl'}>
        <p
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] ${eyebrowClass}`}
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#FFBF38]"
            aria-hidden="true"
          />
          {eyebrow}
        </p>
        <h2
          className={`mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] leading-[1.15] sm:text-4xl lg:text-[2.65rem] ${titleClass}`}
        >
          {title}
        </h2>
        {description ? (
          <p className={`mt-3.5 text-base leading-relaxed sm:text-[1.0625rem] ${descClass}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
