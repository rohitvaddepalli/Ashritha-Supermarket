import { Container } from '@/components/Container';
import { SkeletonBlock, StoreCardSkeleton } from '@/components/Skeleton';

export default function StoresLoading() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading store directory">
      <span className="sr-only">Loading store directory…</span>
      <section className="bg-editorial-grid border-b border-[#E7DDC4]/80 py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-4">
            <SkeletonBlock className="h-6 w-36 rounded-full" />
            <SkeletonBlock className="h-12 w-full max-w-xl rounded-xl" />
            <SkeletonBlock className="h-5 w-11/12 max-w-2xl rounded-md" />
          </div>
          <SkeletonBlock className="mt-8 h-14 w-full rounded-2xl" />
        </Container>
      </section>
      <section className="py-14 sm:py-20">
        <Container className="space-y-8">
          <SkeletonBlock className="h-32 w-full rounded-[1.75rem]" />
          <div className="grid gap-6 lg:grid-cols-2">
            <StoreCardSkeleton />
            <StoreCardSkeleton />
          </div>
        </Container>
      </section>
    </div>
  );
}
