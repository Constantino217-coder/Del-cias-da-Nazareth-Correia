import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionTo?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  kicker,
  title,
  description,
  actionLabel,
  actionTo,
  align = 'left',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCentered ? 'space-y-2.5' : 'space-y-2.5 max-w-2xl'}>
        {kicker && (
          <p className="text-xs font-medium tracking-[0.08em] text-[#8E734E]">
            {kicker}
          </p>
        )}
        <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#1F1B18] headline-balance">
          {title}
        </h2>
        {description && (
          <p className="text-[15px] leading-[1.65] text-[#665E57]">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5C2A32] hover:text-[#471F26] transition-colors whitespace-nowrap shrink-0 pb-1 border-b border-[#5C2A32]/30 hover:border-[#5C2A32]"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
