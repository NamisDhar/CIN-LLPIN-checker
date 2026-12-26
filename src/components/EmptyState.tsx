import { ArrowRight, Building2, FileSpreadsheet } from 'lucide-react';
import { SegmentStrip } from './SegmentStrip';
import { TRANSLATIONS, type Language } from '../utils/i18n';

interface EmptyStateProps {
  onLoadMixed: () => void;
  onLoadErrors: () => void;
  language?: Language;
}

export function EmptyState({ onLoadMixed, onLoadErrors, language = 'en' }: EmptyStateProps) {
  const t = TRANSLATIONS[language];

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#F1F5F9] pb-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-semibold text-[#0F172A]">{t.emptyTitle}</h2>
          <p className="mt-0.5 text-xs text-[#64748B]">{t.emptySubtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onLoadMixed}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            {t.loadMixed}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onLoadErrors}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#334155] transition-colors hover:bg-[#F8FAFC]"
          >
            {t.loadErrors}
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/60 p-4">
          <div className="mb-3 flex items-center gap-2">
            <Building2 className="h-4 w-4 text-[#1E3A8A]" />
            <span className="text-xs font-semibold tracking-wide text-[#0F172A] uppercase">
              {t.cinAnatomyTitle}
            </span>
          </div>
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
          <p className="mt-2.5 text-xs text-[#64748B]">{t.cinSummaryLine}</p>
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/60 p-4">
          <div className="mb-3 flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4 text-[#1E3A8A]" />
            <span className="text-xs font-semibold tracking-wide text-[#0F172A] uppercase">
              {t.llpinAnatomyTitle}
            </span>
          </div>
          <SegmentStrip
            compact
            segments={[
              { key: 'p', label: '3 Letters', value: 'AAA', status: 'neutral' },
              { key: 'h', label: 'Hyphen', value: '-', status: 'neutral' },
              { key: 'n', label: '4 Digits', value: '1234', status: 'neutral' },
            ]}
          />
          <p className="mt-2.5 text-xs text-[#64748B]">{t.llpinSummaryLine}</p>
        </div>
      </div>
    </section>
  );
}
