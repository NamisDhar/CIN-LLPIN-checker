import { CheckCircle2, XCircle, Building2, FileText } from 'lucide-react';
import type { BatchSummary } from '../utils/validator';
import { TRANSLATIONS, type Language } from '../utils/i18n';

interface SummaryMetricsProps {
  summary: BatchSummary;
  activeFilter: FilterType;
  onSelectFilter: (filter: FilterType) => void;
  language?: Language;
}

export type FilterType = 'all' | 'valid' | 'invalid' | 'cin' | 'llpin';

export function SummaryMetrics({
  summary,
  activeFilter,
  onSelectFilter,
  language = 'en',
}: SummaryMetricsProps) {
  const t = TRANSLATIONS[language];
  const validRate = summary.total > 0 ? Math.round((summary.valid / summary.total) * 100) : 0;

  return (
    <section
      aria-label="Validation summary metrics"
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
    >
      <button
        type="button"
        onClick={() => onSelectFilter('all')}
        className={`group flex cursor-pointer flex-col rounded-xl border bg-white p-4 text-left transition-all ${
          activeFilter === 'all'
            ? 'border-[#1E3A8A] ring-1 ring-[#1E3A8A]/20'
            : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium tracking-wide text-[#64748B] uppercase">
            {t.totalChecked}
          </span>
          <FileText className="h-4 w-4 text-[#64748B] group-hover:text-[#1E3A8A]" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono-code text-2xl font-semibold text-[#0F172A] sm:text-[28px]">
            {summary.total.toLocaleString('en-IN')}
          </span>
          {summary.duplicateCount > 0 && (
            <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-medium text-[#B45309]">
              {summary.duplicateCount} dup
            </span>
          )}
        </div>
        <span className="mt-1 text-xs text-[#64748B]">
          {validRate}% {t.passedFormatChecks}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelectFilter('valid')}
        className={`group flex cursor-pointer flex-col rounded-xl border bg-white p-4 text-left transition-all ${
          activeFilter === 'valid'
            ? 'border-[#059669] ring-1 ring-[#059669]/25'
            : 'border-[#E2E8F0] hover:border-[#A7F3D0]'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium tracking-wide text-[#64748B] uppercase">
            {t.valid}
          </span>
          <CheckCircle2 className="h-4 w-4 text-[#059669]" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono-code text-2xl font-semibold text-[#059669] sm:text-[28px]">
            {summary.valid.toLocaleString('en-IN')}
          </span>
        </div>
        <span className="mt-1 text-xs text-[#64748B]">{t.structurallyCompliant}</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectFilter('invalid')}
        className={`group flex cursor-pointer flex-col rounded-xl border bg-white p-4 text-left transition-all ${
          activeFilter === 'invalid'
            ? 'border-[#DC2626] ring-1 ring-[#DC2626]/25'
            : 'border-[#E2E8F0] hover:border-[#FECACA]'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium tracking-wide text-[#64748B] uppercase">
            {t.invalid}
          </span>
          <XCircle className="h-4 w-4 text-[#DC2626]" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono-code text-2xl font-semibold text-[#DC2626] sm:text-[28px]">
            {summary.invalid.toLocaleString('en-IN')}
          </span>
        </div>
        <span className="mt-1 text-xs text-[#64748B]">
          {summary.invalid === 0 ? t.noFormattingErrors : t.needsAttention}
        </span>
      </button>

      <div className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium tracking-wide text-[#64748B] uppercase">
            {t.companiesVsLlps}
          </span>
          <Building2 className="h-4 w-4 text-[#1E3A8A]" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono-code text-2xl font-semibold text-[#0F172A] sm:text-[28px]">
            {summary.cinCount.toLocaleString('en-IN')}
          </span>
          <span className="text-sm font-medium text-[#94A3B8]">/</span>
          <span className="font-mono-code text-2xl font-semibold text-[#1E3A8A] sm:text-[28px]">
            {summary.llpinCount.toLocaleString('en-IN')}
          </span>
        </div>
        <span className="mt-1 text-xs text-[#64748B]">
          {summary.unknownCount > 0
            ? `${summary.unknownCount} ${t.unrecognizedLength}`
            : `${summary.cinCount} CIN · ${summary.llpinCount} LLPIN`}
        </span>
      </div>
    </section>
  );
}
