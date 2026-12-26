import type { CodeSegment } from '../utils/validator';

interface SegmentStripProps {
  segments: CodeSegment[];
  compact?: boolean;
}

export function SegmentStrip({ segments, compact = false }: SegmentStripProps) {
  return (
    <div className="thin-scroll overflow-x-auto pb-1">
      <div className="inline-flex min-w-max items-start gap-2">
        {segments.map((seg, idx) => {
          const isInvalid = seg.status === 'invalid';
          const isMissing = seg.status === 'missing';

          const chipClasses = isInvalid
            ? 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B] ring-2 ring-[#DC2626]/20'
            : isMissing
              ? 'border-dashed border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]'
              : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]';

          const labelClasses =
            isInvalid || isMissing ? 'text-[#B91C1C] font-bold' : 'text-[#475569] font-medium';

          return (
            <div key={`${seg.key}-${idx}`} className="flex flex-col items-center">
              <div
                className={`font-mono-code flex items-center justify-center rounded-md border tracking-[0.06em] transition-colors ${
                  compact
                    ? 'px-2.5 py-1 text-xs font-semibold'
                    : 'min-w-[2.4rem] px-3 py-1.5 text-sm font-semibold sm:text-[15px]'
                } ${chipClasses}`}
                title={seg.error ?? seg.decoded ?? seg.label}
              >
                {seg.value}
              </div>
              <span
                className={`mt-1.5 whitespace-nowrap text-center leading-tight ${
                  compact ? 'text-[11px]' : 'text-[11px] tracking-wide'
                } ${labelClasses}`}
              >
                {seg.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
