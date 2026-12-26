import { useState } from 'react';
import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileSpreadsheet,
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

  const entityLabel =
    result.kind === 'CIN'
      ? t.companyEntity
      : result.kind === 'LLPIN'
        ? t.llpEntity
        : t.unknownEntity;

  const EntityIcon = result.kind === 'LLPIN' ? FileSpreadsheet : Building2;

  const statusBorder = result.isValid
    ? 'border-[#CBD5E1]/90 hover:border-[#94A3B8]'
    : 'border-[#FCA5A5] bg-white hover:border-[#F87171]';

  return (
    <article
      className={`rounded-xl border bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors ${statusBorder}`}
    >
      {/* Top scannable header: Status Badge & Entity Type FIRST, then exact monospace code */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F1F5F9] px-5 py-4 sm:px-6">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {result.isValid ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-bold tracking-wide text-[#047857] uppercase">
                <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.4} />
                {t.validLabel}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2] px-3 py-1 text-xs font-bold tracking-wide text-[#B91C1C] uppercase">
                <XCircle className="h-3.5 w-3.5" strokeWidth={2.4} />
                {t.invalidLabel}
              </span>
            )}

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#1E293B]">
              <EntityIcon className="h-3.5 w-3.5 text-[#1E3A8A]" />
              {entityLabel}
            </span>

            <span className="text-xs font-medium text-[#475569] tabular-nums">
              Line {result.lineNumber}
            </span>

            {result.autoFormatted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-medium text-[#1D4ED8]">
                <Sparkles className="h-3 w-3" />
                {t.autoFormattedFrom} <span className="font-mono-code">{result.rawInput.toUpperCase()}</span>
              </span>
            )}

            {result.duplicateOfLine !== undefined && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-medium text-[#92400E]">
                <AlertCircle className="h-3.5 w-3.5" />
                {t.duplicateOf} {result.duplicateOfLine}
              </span>
            )}
          </div>

          <p className="font-mono-code break-all text-lg font-semibold tracking-[0.05em] text-[#0F172A] sm:text-xl">
            {result.normalized}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {!result.isValid && result.suggestedFix && onApplyFix && (
            <button
              type="button"
              onClick={() => onApplyFix(result.lineNumber, result.suggestedFix!)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#93C5FD] bg-[#EFF6FF] px-3 py-2 text-xs font-semibold text-[#1E3A8A] transition-colors hover:bg-[#DBEAFE]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {t.fixToPrefix}{' '}
                <span className="font-mono-code">{result.suggestedFix}</span>
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#334155] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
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
                <span>{t.copy}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-5 sm:px-6">
        <SegmentStrip segments={result.segments} />

        {/* Valid CIN decoded grid */}
        {result.isValid && result.cinDetails && (
          <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-[#F1F5F9] pt-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="text-xs font-medium text-[#475569]">{t.listingStatus}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
                <span className="font-mono-code mr-1.5 rounded bg-[#EFF6FF] px-1.5 py-0.5 text-xs font-semibold text-[#1E3A8A]">
                  {result.cinDetails.listingStatusCode}
                </span>
                {result.cinDetails.listingStatus}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-[#475569]">{t.companyType}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
                <span className="font-mono-code mr-1.5 rounded bg-[#EFF6FF] px-1.5 py-0.5 text-xs font-semibold text-[#1E3A8A]">
                  {result.cinDetails.companyTypeCode}
                </span>
                {result.cinDetails.companyType}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-[#475569]">{t.stateAndRoc}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
                <span className="font-mono-code mr-1.5 rounded bg-[#EFF6FF] px-1.5 py-0.5 text-xs font-semibold text-[#1E3A8A]">
                  {result.cinDetails.stateCode}
                </span>
                {result.cinDetails.stateName}
                <div className="mt-1 flex items-center gap-1.5 text-xs font-normal text-[#334155]">
                  <Landmark className="h-3.5 w-3.5 shrink-0 text-[#475569]" />
                  <span>{result.cinDetails.rocOffice}</span>
                </div>
                {result.cinDetails.stateNote && (
                  <p className="mt-1 text-xs font-normal text-[#92400E]">
                    {result.cinDetails.stateNote}
                  </p>
                )}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-[#475569]">{t.incorporationYear}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#0F172A] tabular-nums">
                {result.cinDetails.incorporationYear}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-[#475569]">{t.industryNic}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
                <span className="font-mono-code">{result.cinDetails.industryCode}</span>
                <span className="ml-1.5 text-xs font-normal text-[#475569]">(5-digit NIC)</span>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-[#475569]">{t.registrationNo}</dt>
              <dd className="font-mono-code mt-1 text-sm font-semibold text-[#0F172A]">
                {result.cinDetails.registrationNumber}
              </dd>
            </div>
          </dl>
        )}

        {/* Valid LLPIN note */}
        {result.isValid && result.llpinDetails && (
          <div className="mt-5 flex items-start gap-3 rounded-lg border border-[#FCD34D] bg-[#FFFBEB] px-4 py-3.5 text-sm leading-relaxed text-[#78350F]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
            <div className="space-y-1.5">
              <div>
                <span className="font-semibold text-[#78350F]">{t.mcaNotePrefix}</span>
                {result.llpinDetails.note}
              </div>
              <a
                href={MCA_MASTER_DATA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#1E3A8A] underline-offset-2 hover:underline"
              >
                <span>{t.verifyOnMca}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Plain-English error list with clear one-sentence fix */}
        {!result.isValid && result.errors.length > 0 && (
          <div className="mt-5 space-y-2.5 border-t border-[#FEE2E2] pt-4">
            <p className="text-xs font-bold tracking-wide text-[#991B1B] uppercase">
              {result.errors.length === 1
                ? t.issuesSingular
                : `${result.errors.length} ${t.issuesPlural}`}
            </p>
            <ul className="space-y-2">
              {result.errors.map((issue, idx) => (
                <li
                  key={`${issue.field}-${idx}`}
                  className="flex items-start gap-2.5 rounded-lg border border-[#FEE2E2] bg-[#FEF2F2]/80 px-3.5 py-3 text-sm leading-relaxed text-[#7F1D1D]"
                >
                  <XCircle className="mt-1 h-4 w-4 shrink-0 text-[#DC2626]" />
                  <div>
                    <p className="font-medium text-[#7F1D1D]">
                      <span className="font-bold text-[#991B1B]">{issue.field}:</span>{' '}
                      {issue.message}
                    </p>
                    {issue.hint && (
                      <p className="mt-1 text-sm text-[#991B1B]">
                        <span className="font-semibold">{t.howToFix}</span> {issue.hint}
                      </p>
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
