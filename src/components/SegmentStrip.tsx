import type { CodeSegment } from '../utils/validator';

interface SegmentStripProps {
  segments: CodeSegment[];
  compact?: boolean;
}

export function SegmentStrip({ segments, compact = false }: SegmentStripProps) {
  return (
    <div className="thin-scroll overflow-x-auto pb-1">
      <div className="inline-flex min-w-max items-start gap-1.5">
        {segments.map((seg, idx) => {
          const isInvalid = seg.status === 'invalid';
          const isMissing = seg.status === 'missing';

          const chipClasses = isInvalid
            ? 'border-[#DC2626] bg-[#FEF2F2] text-[#B91C1C] ring-1 ring-[#DC2626]/20'
            : isMissing
              ? 'border-dashed border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]'
              : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]';

          const labelClasses = isInvalid || isMissing ? 'text-[#DC2626] font-semibold' : 'text-[#64748B]';

          return (
            <div key={`${seg.key}-${idx}`} className="flex flex-col items-center">
              <div
                className={`font-mono-code flex items-center justify-center rounded-md border tracking-[0.06em] transition-colors ${
                  compact
                    ? 'px-2 py-0.5 text-xs font-medium'
                    : 'min-w-[2.1rem] px-2.5 py-1.5 text-[13px] font-semibold sm:text-sm'
                } ${chipClasses}`}
                title={seg.error ?? seg.decoded ?? seg.label}
              >
                {seg.value}
              </div>
              <span
                className={`mt-1 whitespace-nowrap text-center leading-tight ${
                  compact ? 'text-[10px]' : 'text-[10px] tracking-wide uppercase'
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
