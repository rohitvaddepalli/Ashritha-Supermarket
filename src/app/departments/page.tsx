import type { Metadata } from 'next';
import { Container } from '@/components/Container';
import { DepartmentCard } from '@/components/DepartmentCard';
import { CalloutBanner } from '@/components/CalloutBanner';
import { DEPARTMENTS } from '@/data/departments';

export const metadata: Metadata = {
  title: 'Core Departments',
  description:
    'Explore the six core editorial grocery and household departments at Ashritha Supermarket: Produce, Rice and pulses, Dairy, Cooking essentials, Snacks, and Home care.',
};

export default function DepartmentsPage() {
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
              Departments Overview
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#192E25] sm:text-5xl">
              Six core departments, thoughtfully curated.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#44584F]">
              This editorial showcase introduces the everyday grocery and home care aisles
              at Ashritha Supermarket — designed for calm, unhurried browsing in store.
            </p>
          </div>

          <p className="mt-4 max-w-2xl text-sm font-medium text-[#44584F]">
            Editorial showcase — browse our six core grocery and home care aisles below.
          </p>

          {/* Quick jump pills */}
          <nav aria-label="Departments jump links" className="mt-8">
            <ul className="flex flex-wrap gap-2.5">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.id}>
                  <a
                    href={`#${dept.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E7DDC4] bg-[#FFFDF8] px-4 text-sm font-bold text-[#192E25] transition-colors duration-200 hover:border-[#14583F] hover:bg-[#EAF2EE] hover:text-[#14583F]"
                  >
                    <span className="font-display text-xs font-extrabold text-[#14583F]">
                      {dept.number}
                    </span>
                    {dept.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container className="space-y-8 sm:space-y-10">
          {DEPARTMENTS.map((department, index) => (
            <DepartmentCard
              key={department.id}
              department={department}
              variant="editorial"
              index={index}
            />
          ))}
        </Container>
      </section>

      <CalloutBanner
        eyebrow="In-Person Visits"
        title="Experience these departments in store"
        description="Use our informational directory to preview Ashritha Supermarket locations and read what to expect on your visit."
        primaryCta={{ label: 'Find a store', href: '/stores/' }}
        secondaryCta={{ label: 'In-store experience', href: '/experience/' }}
      />
    </>
  );
}
