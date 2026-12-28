interface BrandMarkProps {
  tone?: 'dark' | 'light';
  showGroup?: boolean;
  className?: string;
}

export function BrandMark({
  tone = 'dark',
  showGroup = false,
  className = '',
}: BrandMarkProps) {
  const titleColor = tone === 'light' ? 'text-[#FFFAEF]' : 'text-[#14583F]';
  const groupColor = tone === 'light' ? 'text-[#FFFAEF]/80' : 'text-[#44584F]';
  const badgeBg = tone === 'light' ? '#FFFAEF' : '#14583F';
  const leafFill = tone === 'light' ? '#14583F' : '#FFFAEF';

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-10 w-10 shrink-0"
      >
        <rect width="40" height="40" rx="13" fill={badgeBg} />
        <path
          d="M20 9.5C13.6 11.4 10.5 16.5 10.5 22.2C10.5 26.8 14.3 30.2 19.8 30.5C25.9 30.2 29.5 26.1 29.5 20.6C29.5 15.2 26.1 11.3 20 9.5Z"
          fill={leafFill}
          fillOpacity="0.16"
        />
        <path
          d="M19.8 29.8V16.8M19.8 22.2C22.9 21.8 25.5 19.7 26.4 16.3C22.7 16.4 20.4 18.4 19.8 22.2ZM19.8 24.4C16.9 24.1 14.5 22.1 13.7 18.9C17.1 19 19.2 20.8 19.8 24.4Z"
          stroke={leafFill}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="11.5" r="2.3" fill="#FFBF38" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.15rem] font-extrabold tracking-[-0.02em] sm:text-[1.22rem] ${titleColor}`}
        >
          Ashritha
        </span>
        <span
          className={`mt-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] ${groupColor}`}
        >
          {showGroup ? 'Supermarket · Ashritha Group' : 'Supermarket'}
        </span>
      </span>
    </span>
  );
}
