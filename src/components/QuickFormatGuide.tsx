import { useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { SegmentStrip } from './SegmentStrip';
import { TRANSLATIONS, type Language } from '../utils/i18n';

interface QuickFormatGuideProps {
  language?: Language;
}

export function QuickFormatGuide({ language = 'en' }: QuickFormatGuideProps) {
  const [open, setOpen] = useState(false);
  const t = TRANSLATIONS[language];

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F8FAFC]/80 sm:px-5"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
          <Info className="h-4 w-4 shrink-0 text-[#1E3A8A]" />
          <span>{t.quickFormatToggle}</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#475569]">
          <span className="hidden sm:inline font-mono-code text-[#64748B]">
            L17110MH1973PLC019786 · AAA-1234
          </span>
          {open ? (
            <ChevronUp className="h-4 w-4 text-[#475569]" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#475569]" />
          )}
        </span>
      </button>

      {open && (
        <div className="grid gap-4 border-t border-[#E2E8F0] px-4 py-4 sm:px-5 md:grid-cols-2">
          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4">
            <p className="mb-2.5 text-sm font-semibold text-[#0F172A]">{t.cinAnatomyTitle}</p>
            <SegmentStrip
              compact
              segments={[
                { key: 'l', label: 'Listing', value: 'L', status: 'neutral' },
                { key: 'i', label: 'Industry', value: '17110', status: 'neutral' },
                { key: 's', label: 'State', value: 'MH', status: 'neutral' },
                { key: 'y', label: 'Year', value: '1973', status: 'neutral' },
                { key: 't', label: 'Type', value: 'PLC', status: 'neutral' },
                { key: 'r', label: 'Reg No', value: '019786', status: 'neutral' },
              ]}
            />
            <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">{t.cinSummaryLine}</p>
          </div>

          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4">
            <p className="mb-2.5 text-sm font-semibold text-[#0F172A]">{t.llpinAnatomyTitle}</p>
            <SegmentStrip
              compact
              segments={[
                { key: 'p', label: 'Prefix', value: 'AAA', status: 'neutral' },
                { key: 'h', label: 'Hyphen', value: '-', status: 'neutral' },
                { key: 'n', label: 'Number', value: '1234', status: 'neutral' },
              ]}
            />
            <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">{t.llpinSummaryLine}</p>
          </div>
        </div>
      )}
    </div>
  );
}
