import { Container } from '@/components/Container';
import { DepartmentEditorialSkeleton, SkeletonBlock } from '@/components/Skeleton';

export default function DepartmentsLoading() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading departments">
      <span className="sr-only">Loading departments…</span>
      <section className="bg-editorial-grid border-b border-[#E7DDC4]/80 py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-4">
            <SkeletonBlock className="h-6 w-44 rounded-full" />
            <SkeletonBlock className="h-12 w-full max-w-xl rounded-xl" />
            <SkeletonBlock className="h-5 w-11/12 max-w-2xl rounded-md" />
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonBlock key={i} className="h-[44px] w-36 rounded-full" />
            ))}
          </div>
        </Container>
      </section>
      <section className="py-14 sm:py-20">
        <Container className="space-y-8 sm:space-y-10">
          <DepartmentEditorialSkeleton />
          <DepartmentEditorialSkeleton reverse />
        </Container>
      </section>
    </div>
  );
}
