import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Landmark,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  formatSingleResultText,
  MCA_MASTER_DATA_URL,
  type ValidationResult,
} from '../utils/validator';
import { TRANSLATIONS, type Language } from '../utils/i18n';
import { SegmentStrip } from './SegmentStrip';

interface ResultCardProps {
  result: ValidationResult;
  onApplyFix?: (lineNumber: number, fixedValue: string) => void;
  language?: Language;
}

export function ResultCard({ result, onApplyFix, language = 'en' }: ResultCardProps) {
  const [copied, setCopied] = useState(false);
  const t = TRANSLATIONS[language];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatSingleResultText(result));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formatSingleResultText(result);
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const statusBorder = result.isValid
    ? 'border-[#E2E8F0] hover:border-[#CBD5E1]'
    : 'border-[#FECACA] bg-white hover:border-[#FCA5A5]';

  return (
    <article
      className={`rounded-xl border bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors ${statusBorder}`}
    >
      {/* Top header row */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F1F5F9] px-4 py-3.5 sm:px-5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-code rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[11px] font-medium text-[#64748B]">
              #{result.lineNumber}
            </span>

            <span className="font-mono-code break-all text-base font-semibold tracking-[0.04em] text-[#0F172A] sm:text-[17px]">
              {result.normalized}
            </span>

            {result.isValid ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-[#047857]">
                <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.2} />
                {t.validLabel} {result.kind}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF2F2] px-2.5 py-0.5 text-xs font-semibold text-[#B91C1C]">
                <XCircle className="h-3.5 w-3.5" strokeWidth={2.2} />
                {result.kind !== 'UNKNOWN' ? `${t.invalidLabel} ${result.kind}` : t.invalidFormatLabel}
              </span>
            )}

            {result.autoFormatted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-medium text-[#1D4ED8]">
                <Sparkles className="h-3 w-3" />
                {t.autoFormattedFrom} {result.rawInput.toUpperCase()}
              </span>
            )}

            {result.duplicateOfLine !== undefined && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-medium text-[#B45309]">
                <AlertCircle className="h-3 w-3" />
                {t.duplicateOf} #{result.duplicateOfLine}
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {!result.isValid && result.suggestedFix && onApplyFix && (
            <button
              type="button"
              onClick={() => onApplyFix(result.lineNumber, result.suggestedFix!)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1.5 text-xs font-medium text-[#1E3A8A] transition-colors hover:bg-[#DBEAFE]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {t.fixToPrefix} {result.suggestedFix}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
            title="Copy decoded result"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#059669]" />
                <span className="text-[#059669]">{t.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.copy}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="px-4 py-4 sm:px-5">
        <SegmentStrip segments={result.segments} />

        {/* Valid CIN decoded grid */}
        {result.isValid && result.cinDetails && (
          <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[#F1F5F9] pt-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="text-[11px] font-medium tracking-wide text-[#64748B] uppercase">
                {t.listingStatus}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#0F172A]">
                <span className="font-mono-code mr-1.5 rounded bg-[#F1F5F9] px-1.5 py-0.5 text-xs font-semibold text-[#1E3A8A]">
                  {result.cinDetails.listingStatusCode}
                </span>
                {result.cinDetails.listingStatus}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-medium tracking-wide text-[#64748B] uppercase">
                {t.companyType}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#0F172A]">
                <span className="font-mono-code mr-1.5 rounded bg-[#F1F5F9] px-1.5 py-0.5 text-xs font-semibold text-[#1E3A8A]">
                  {result.cinDetails.companyTypeCode}
                </span>
                {result.cinDetails.companyType}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-medium tracking-wide text-[#64748B] uppercase">
                {t.stateAndRoc}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#0F172A]">
                <span className="font-mono-code mr-1.5 rounded bg-[#F1F5F9] px-1.5 py-0.5 text-xs font-semibold text-[#1E3A8A]">
                  {result.cinDetails.stateCode}
                </span>
                {result.cinDetails.stateName}
                <div className="mt-1 flex items-center gap-1 text-xs font-normal text-[#475569]">
                  <Landmark className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
                  <span>{result.cinDetails.rocOffice}</span>
                </div>
                {result.cinDetails.stateNote && (
                  <p className="mt-0.5 text-[11px] font-normal text-[#B45309]">
                    {result.cinDetails.stateNote}
                  </p>
                )}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-medium tracking-wide text-[#64748B] uppercase">
                {t.incorporationYear}
              </dt>
              <dd className="font-mono-code mt-0.5 text-sm font-medium text-[#0F172A]">
                {result.cinDetails.incorporationYear}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-medium tracking-wide text-[#64748B] uppercase">
                {t.industryNic}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#0F172A]">
                <span className="font-mono-code">{result.cinDetails.industryCode}</span>
                <span className="ml-1.5 text-xs font-normal text-[#64748B]">(5-digit NIC)</span>
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-medium tracking-wide text-[#64748B] uppercase">
                {t.registrationNo}
              </dt>
              <dd className="font-mono-code mt-0.5 text-sm font-medium text-[#0F172A]">
                {result.cinDetails.registrationNumber}
              </dd>
            </div>
          </dl>
        )}

        {/* Valid LLPIN note */}
        {result.isValid && result.llpinDetails && (
          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-3 text-xs leading-relaxed text-[#92400E]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
            <div className="space-y-1.5">
              <div>
                <span className="font-semibold text-[#78350F]">{t.mcaNotePrefix}</span>
                {result.llpinDetails.note}
              </div>
              <a
                href={MCA_MASTER_DATA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A] underline-offset-2 hover:underline"
              >
                <span>{t.verifyOnMca}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}

        {/* Detailed error reporting */}
        {!result.isValid && result.errors.length > 0 && (
          <div className="mt-4 space-y-2 border-t border-[#FEE2E2] pt-3.5">
            <p className="text-xs font-semibold tracking-wide text-[#991B1B] uppercase">
              {result.errors.length === 1
                ? t.issuesSingular
                : `${result.errors.length} ${t.issuesPlural}`}
            </p>
            <ul className="space-y-1.5">
              {result.errors.map((issue, idx) => (
                <li
                  key={`${issue.field}-${idx}`}
                  className="flex items-start gap-2 rounded-lg bg-[#FEF2F2]/75 px-3 py-2 text-[13px] leading-snug text-[#7F1D1D]"
                >
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                  <div>
                    <span className="font-semibold text-[#991B1B]">{issue.field}:</span>{' '}
                    <span>{issue.message}</span>
                    {issue.hint && (
                      <p className="mt-0.5 text-xs text-[#B91C1C]/90">{issue.hint}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
