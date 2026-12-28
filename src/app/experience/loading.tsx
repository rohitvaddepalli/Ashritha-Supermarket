import { Container } from '@/components/Container';
import { SkeletonBlock, StoryCardSkeleton } from '@/components/Skeleton';

export default function ExperienceLoading() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading experience">
      <span className="sr-only">Loading in-store experience…</span>
      <section className="bg-editorial-grid border-b border-[#E7DDC4]/80 py-14 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-5">
              <SkeletonBlock className="h-6 w-40 rounded-full" />
              <SkeletonBlock className="h-12 w-full rounded-xl" />
              <SkeletonBlock className="h-5 w-11/12 rounded-md" />
              <SkeletonBlock className="h-5 w-4/5 rounded-md" />
              <div className="flex gap-3 pt-2">
                <SkeletonBlock className="h-12 w-36 rounded-full" />
                <SkeletonBlock className="h-12 w-36 rounded-full" />
              </div>
            </div>
            <div className="lg:col-span-7">
              <SkeletonBlock className="aspect-[16/10] w-full rounded-[2rem]" />
            </div>
          </div>
        </Container>
      </section>
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-7 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <StoryCardSkeleton key={i} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
