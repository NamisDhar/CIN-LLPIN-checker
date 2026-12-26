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
        className={`group flex cursor-pointer flex-col rounded-xl border bg-white p-4 text-left transition-all sm:p-5 ${
          activeFilter === 'all'
            ? 'border-[#1E3A8A] ring-2 ring-[#1E3A8A]/15'
            : 'border-[#CBD5E1] hover:border-[#94A3B8]'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-[#475569] uppercase">
            {t.totalChecked}
          </span>
          <FileText className="h-4 w-4 text-[#475569] group-hover:text-[#1E3A8A]" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-[#0F172A] tabular-nums sm:text-3xl">
            {summary.total.toLocaleString('en-IN')}
          </span>
          {summary.duplicateCount > 0 && (
            <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-xs font-semibold text-[#92400E]">
              {summary.duplicateCount} dup
            </span>
          )}
        </div>
        <span className="mt-1 text-sm text-[#475569]">
          {validRate}% {t.passedFormatChecks}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelectFilter('valid')}
        className={`group flex cursor-pointer flex-col rounded-xl border bg-white p-4 text-left transition-all sm:p-5 ${
          activeFilter === 'valid'
            ? 'border-[#059669] ring-2 ring-[#059669]/20'
            : 'border-[#CBD5E1] hover:border-[#6EE7B7]'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-[#475569] uppercase">
            {t.valid}
          </span>
          <CheckCircle2 className="h-4 w-4 text-[#059669]" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-[#047857] tabular-nums sm:text-3xl">
            {summary.valid.toLocaleString('en-IN')}
          </span>
        </div>
        <span className="mt-1 text-sm text-[#475569]">{t.formatLooksGood}</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectFilter('invalid')}
        className={`group flex cursor-pointer flex-col rounded-xl border bg-white p-4 text-left transition-all sm:p-5 ${
          activeFilter === 'invalid'
            ? 'border-[#DC2626] ring-2 ring-[#DC2626]/20'
            : 'border-[#CBD5E1] hover:border-[#FCA5A5]'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-[#475569] uppercase">
            {t.invalid}
          </span>
          <XCircle className="h-4 w-4 text-[#DC2626]" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-[#B91C1C] tabular-nums sm:text-3xl">
            {summary.invalid.toLocaleString('en-IN')}
          </span>
        </div>
        <span className="mt-1 text-sm text-[#475569]">
          {summary.invalid === 0 ? t.noFormattingErrors : t.needsFixing}
        </span>
      </button>

      <div className="flex flex-col rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-[#475569] uppercase">
            {t.companiesVsLlps}
          </span>
          <Building2 className="h-4 w-4 text-[#1E3A8A]" />
        </div>
        <div className="mt-2 flex items-baseline gap-2 tabular-nums">
          <span className="text-2xl font-bold text-[#0F172A] sm:text-3xl">
            {summary.cinCount.toLocaleString('en-IN')}
          </span>
          <span className="text-base font-medium text-[#64748B]">/</span>
          <span className="text-2xl font-bold text-[#1E3A8A] sm:text-3xl">
            {summary.llpinCount.toLocaleString('en-IN')}
          </span>
        </div>
        <span className="mt-1 text-sm text-[#475569]">
          {summary.unknownCount > 0
            ? `${summary.unknownCount} ${t.wrongLength}`
            : `${summary.cinCount} ${t.filterCompany} · ${summary.llpinCount} ${t.filterLlp}`}
        </span>
      </div>
    </section>
  );
}
