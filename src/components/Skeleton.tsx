import { Container } from '@/components/Container';

interface SkeletonBlockProps {
  className?: string;
}

export function SkeletonBlock({ className = '' }: SkeletonBlockProps) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton rounded-xl ${className}`.trim()}
    />
  );
}

export function DepartmentCardSkeleton() {
  return (
    <div className="surface-card flex h-full flex-col overflow-hidden rounded-[1.75rem]">
      <SkeletonBlock className="aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <SkeletonBlock className="h-3 w-28 rounded-full" />
        <div className="flex items-center justify-between gap-3">
          <SkeletonBlock className="h-7 w-40 rounded-lg" />
          <SkeletonBlock className="h-9 w-9 shrink-0 rounded-full" />
        </div>
        <SkeletonBlock className="h-4 w-full rounded-md" />
        <SkeletonBlock className="h-4 w-4/5 rounded-md" />
      </div>
    </div>
  );
}

export function DepartmentEditorialSkeleton({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="surface-card rounded-[2rem] p-5 sm:p-7 lg:p-9">
      <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
        <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
          <SkeletonBlock className="aspect-[4/3] w-full rounded-[1.5rem]" />
        </div>
        <div className={`space-y-4 lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
          <div className="flex items-center gap-3">
            <SkeletonBlock className="h-6 w-32 rounded-full" />
            <SkeletonBlock className="h-4 w-28 rounded-full" />
          </div>
          <SkeletonBlock className="h-9 w-3/4 rounded-lg" />
          <SkeletonBlock className="h-4 w-full rounded-md" />
          <SkeletonBlock className="h-4 w-11/12 rounded-md" />
          <div className="space-y-2.5 border-t border-[#E7DDC4] pt-5">
            <SkeletonBlock className="h-4 w-4/5 rounded-md" />
            <SkeletonBlock className="h-4 w-3/5 rounded-md" />
            <SkeletonBlock className="h-4 w-2/3 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function StoreCardSkeleton() {
  return (
    <div className="surface-card flex h-full flex-col rounded-[2rem] p-6 sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <SkeletonBlock className="h-6 w-32 rounded-full" />
        <SkeletonBlock className="h-5 w-28 rounded-full" />
      </div>
      <SkeletonBlock className="mt-5 h-8 w-56 rounded-lg" />
      <SkeletonBlock className="mt-2 h-4 w-36 rounded-md" />
      <SkeletonBlock className="mt-4 h-4 w-full rounded-md" />
      <SkeletonBlock className="mt-2 h-4 w-5/6 rounded-md" />
      <div className="mt-6 grid gap-4 rounded-2xl border border-[#E7DDC4] bg-[#FFFAEF] p-5 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <SkeletonBlock className="h-3 w-20 rounded-full" />
            <SkeletonBlock className="h-4 w-full rounded-md" />
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <SkeletonBlock className="h-6 w-20 rounded-full" />
        <SkeletonBlock className="h-6 w-28 rounded-full" />
        <SkeletonBlock className="h-6 w-16 rounded-full" />
      </div>
    </div>
  );
}

export function StoryCardSkeleton() {
  return (
    <div className="surface-card flex h-full flex-col overflow-hidden rounded-[1.85rem]">
      <SkeletonBlock className="aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
        <SkeletonBlock className="h-6 w-28 rounded-full" />
        <SkeletonBlock className="h-7 w-44 rounded-lg" />
        <SkeletonBlock className="h-4 w-56 rounded-md" />
        <SkeletonBlock className="mt-1 h-4 w-full rounded-md" />
        <SkeletonBlock className="h-4 w-11/12 rounded-md" />
        <SkeletonBlock className="h-4 w-4/5 rounded-md" />
      </div>
    </div>
  );
}

export function HomePageSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading page">
      <span className="sr-only">Loading page content…</span>
      <section className="bg-editorial-grid pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-5 lg:col-span-6">
              <SkeletonBlock className="h-7 w-48 rounded-full" />
              <div className="space-y-3">
                <SkeletonBlock className="h-12 w-full rounded-xl sm:h-14" />
                <SkeletonBlock className="h-12 w-4/5 rounded-xl sm:h-14" />
              </div>
              <SkeletonBlock className="h-5 w-11/12 rounded-md" />
              <SkeletonBlock className="h-5 w-2/3 rounded-md" />
              <div className="flex flex-wrap gap-3.5 pt-2">
                <SkeletonBlock className="h-[50px] w-40 rounded-full" />
                <SkeletonBlock className="h-[50px] w-48 rounded-full" />
              </div>
            </div>
            <div className="lg:col-span-6">
              <SkeletonBlock className="aspect-[16/10] w-full rounded-[2rem]" />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="space-y-3">
            <SkeletonBlock className="h-6 w-36 rounded-full" />
            <SkeletonBlock className="h-10 w-80 max-w-full rounded-xl" />
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <DepartmentCardSkeleton key={i} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
