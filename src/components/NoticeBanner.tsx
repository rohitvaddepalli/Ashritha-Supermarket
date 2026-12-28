import { Info } from 'lucide-react';

interface NoticeBannerProps {
  title: string;
  children: string;
  tone?: 'mango' | 'leaf';
}

export function NoticeBanner({ title, children, tone = 'mango' }: NoticeBannerProps) {
  const styles =
    tone === 'leaf'
      ? 'border-[#14583F]/20 bg-[#EAF2EE] text-[#192E25]'
      : 'border-[#FFBF38]/60 bg-[#FFF2CC] text-[#192E25]';
  const iconStyle =
    tone === 'leaf' ? 'text-[#14583F]' : 'text-[#B63824]';

  return (
    <aside
      aria-label={title}
      className={`flex items-start gap-3.5 rounded-2xl border px-5 py-4 ${styles}`}
    >
      <Info className={`mt-0.5 h-5 w-5 shrink-0 ${iconStyle}`} aria-hidden="true" />
      <div className="text-sm leading-relaxed">
        <span className="font-bold">{title}: </span>
        <span>{children}</span>
      </div>
    </aside>
  );
}
