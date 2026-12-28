import { SkeletonImage } from '@/components/SkeletonImage';
import type { KitchenStory } from '@/data/site';

interface StoryCardProps {
  story: KitchenStory;
}

const TAG_MAP: Record<KitchenStory['accent'], string> = {
  tomato: 'bg-[#F9EAE7] text-[#B63824]',
  mango: 'bg-[#FFF2CC] text-[#192E25]',
  leaf: 'bg-[#EAF2EE] text-[#14583F]',
};

export function StoryCard({ story }: StoryCardProps) {
  return (
    <article className="group surface-card surface-card-interactive flex h-full flex-col overflow-hidden rounded-[1.85rem]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F0DF]">
        <SkeletonImage
          src={story.imageSrc}
          alt={story.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="image-zoom object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <span
          className={`inline-flex w-fit items-center rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] ${TAG_MAP[story.accent]}`}
        >
          {story.tag}
        </span>

        <h3 className="mt-4 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#192E25]">
          {story.title}
        </h3>
        <p className="mt-1.5 text-sm font-semibold text-[#14583F]">{story.subtitle}</p>
        <p className="mt-3.5 text-base leading-relaxed text-[#44584F]">{story.story}</p>

        <p className="mt-auto border-t border-[#E7DDC4] pt-4 text-xs font-medium leading-relaxed text-[#44584F]">
          {story.moodNote}
        </p>
      </div>
    </article>
  );
}
