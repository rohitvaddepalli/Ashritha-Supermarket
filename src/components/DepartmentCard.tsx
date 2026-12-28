import { SkeletonImage } from '@/components/SkeletonImage';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Department } from '@/data/site';

interface DepartmentCardProps {
  department: Department;
  variant?: 'preview' | 'editorial';
  index?: number;
}

const ACCENT_MAP: Record<Department['accent'], string> = {
  leaf: 'bg-[#EAF2EE] text-[#14583F]',
  mango: 'bg-[#FFF2CC] text-[#192E25]',
  tomato: 'bg-[#F9EAE7] text-[#B63824]',
};

export function DepartmentCard({
  department,
  variant = 'preview',
  index = 0,
}: DepartmentCardProps) {
  if (variant === 'editorial') {
    const reverse = index % 2 === 1;
    return (
      <article
        id={department.slug}
        className="group scroll-mt-28 surface-card rounded-[2rem] p-5 sm:p-7 lg:p-9"
      >
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
            <div className="image-frame relative aspect-[4/3] w-full">
              <SkeletonImage
                src={department.imageSrc}
                alt={department.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="image-zoom object-cover"
              />
            </div>
          </div>

          <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center rounded-full px-3.5 py-1 font-display text-xs font-extrabold tracking-[0.12em] uppercase ${ACCENT_MAP[department.accent]}`}
              >
                Department {department.number}
              </span>
              <span className="text-sm font-medium text-[#44584F]">
                {department.shortLabel}
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#192E25] sm:text-4xl">
              {department.name}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#44584F] sm:text-[1.0625rem]">
              {department.description}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-[#E7DDC4] pt-5">
              {department.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[0.98rem] font-medium text-[#192E25]"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FFBF38]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    );
  }

  return (
    <Link
      href={`/departments/#${department.slug}`}
      className="group surface-card surface-card-interactive flex h-full flex-col overflow-hidden rounded-[1.75rem]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F0DF]">
        <SkeletonImage
          src={department.imageSrc}
          alt={department.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="image-zoom object-cover"
        />
        <span
          className={`absolute left-4 top-4 z-10 inline-flex items-center rounded-full px-3 py-1 font-display text-xs font-extrabold tracking-[0.1em] shadow-sm ${ACCENT_MAP[department.accent]}`}
        >
          {department.number}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#44584F]">
          {department.shortLabel}
        </p>
        <div className="mt-1.5 flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[#192E25] transition-colors duration-200 group-hover:text-[#14583F]">
            {department.name}
          </h3>
          <span
            className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF2EE] text-[#14583F] transition-colors duration-200 group-hover:bg-[#14583F] group-hover:text-[#FFFAEF]"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-2.5 text-base leading-relaxed text-[#44584F]">
          {department.summary}
        </p>
      </div>
    </Link>
  );
}
