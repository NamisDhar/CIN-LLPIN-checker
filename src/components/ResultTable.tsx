import { CheckCircle2, Info, Sparkles, XCircle } from 'lucide-react';
import type { ValidationResult } from '../utils/validator';
import { TRANSLATIONS, type Language } from '../utils/i18n';

interface ResultTableProps {
  results: ValidationResult[];
  onApplyFix?: (lineNumber: number, fixedValue: string) => void;
  language?: Language;
}

export function ResultTable({ results, onApplyFix, language = 'en' }: ResultTableProps) {
  const t = TRANSLATIONS[language];

  return (
    <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white">
      <div className="thin-scroll overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold tracking-wide text-[#475569] uppercase">
              <th className="py-3.5 pl-4 pr-2">Line</th>
              <th className="px-3 py-3.5">Status &amp; Type</th>
              <th className="px-3 py-3.5">Code</th>
              <th className="px-3 py-3.5">{t.listingStatus}</th>
              <th className="px-3 py-3.5">State &amp; RoC</th>
              <th className="px-3 py-3.5">Year</th>
              <th className="px-3 py-3.5">{t.companyType}</th>
              <th className="py-3.5 pl-3 pr-4">Details / How to fix</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {results.map((r) => {
              const entityLabel =
                r.kind === 'CIN'
                  ? t.companyEntity
                  : r.kind === 'LLPIN'
                    ? t.llpEntity
                    : t.unknownEntity;

              return (
                <tr
                  key={r.id}
                  className={
                    r.isValid ? 'hover:bg-[#F8FAFC]/80' : 'bg-[#FEF2F2]/40 hover:bg-[#FEF2F2]/70'
                  }
                >
                  <td className="py-3.5 pl-4 pr-2 text-sm text-[#475569] tabular-nums">
                    {r.lineNumber}
                  </td>
                  <td className="px-3 py-3.5 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      {r.isValid ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-bold text-[#047857]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {t.validLabel}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF2F2] px-2.5 py-0.5 text-xs font-bold text-[#B91C1C]">
                          <XCircle className="h-3.5 w-3.5" />
                          {t.invalidLabel}
                        </span>
                      )}
                      <span className="rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-0.5 text-xs font-medium text-[#334155]">
                        {entityLabel}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code font-semibold tracking-[0.03em] text-[#0F172A]">
                        {r.normalized}
                      </span>
                      {r.duplicateOfLine !== undefined && (
                        <span
                          className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-xs font-medium text-[#92400E]"
                          title={`Same as line ${r.duplicateOfLine}`}
                        >
                          dup
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-sm text-[#1E293B]">
                    {r.cinDetails ? (
                      <span>{r.cinDetails.listingStatusCode === 'L' ? 'Listed' : 'Unlisted'}</span>
                    ) : (
                      <span className="text-[#64748B]">—</span>
                    )}
                  </td>
                  <td className="px-3 py-3.5 text-sm text-[#1E293B]">
                    {r.cinDetails ? (
                      <div>
                        <span className="font-mono-code mr-1 font-semibold text-[#1E3A8A]">
                          {r.cinDetails.stateCode}
                        </span>
                        <span>{r.cinDetails.stateName}</span>
                        <div className="mt-0.5 text-xs text-[#475569]">
                          {r.cinDetails.rocOffice}
                        </div>
                      </div>
                    ) : (
                      <span className="text-[#64748B]">—</span>
                    )}
                  </td>
                  <td className="px-3 py-3.5 text-sm text-[#1E293B] tabular-nums">
                    {r.cinDetails ? (
                      r.cinDetails.incorporationYear
                    ) : (
                      <span className="text-[#64748B]">—</span>
                    )}
                  </td>
                  <td className="px-3 py-3.5 text-sm text-[#1E293B]">
                    {r.cinDetails ? (
                      <span>
                        <span className="font-mono-code mr-1 font-semibold text-[#1E3A8A]">
                          {r.cinDetails.companyTypeCode}
                        </span>
                        <span className="text-[#334155]">{r.cinDetails.companyType}</span>
                      </span>
                    ) : (
                      <span className="text-[#64748B]">—</span>
                    )}
                  </td>
                  <td className="py-3.5 pl-3 pr-4 text-sm">
                    {r.isValid && r.llpinDetails ? (
                      <span className="inline-flex items-start gap-1.5 text-[#78350F]">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                        <span>Check MCA21 for live LLP details</span>
                      </span>
                    ) : r.isValid && r.cinDetails ? (
                      <span className="text-[#334155]">
                        Industry <span className="font-mono-code">{r.cinDetails.industryCode}</span> · Reg{' '}
                        <span className="font-mono-code">{r.cinDetails.registrationNumber}</span>
                      </span>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[#991B1B]">
                          {r.errors.map((e) => e.message).join(' ')}
                        </span>
                        {r.suggestedFix && onApplyFix && (
                          <button
                            type="button"
                            onClick={() => onApplyFix(r.lineNumber, r.suggestedFix!)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#93C5FD] bg-[#EFF6FF] px-2 py-1 text-xs font-semibold text-[#1E3A8A] hover:bg-[#DBEAFE]"
                          >
                            <Sparkles className="h-3 w-3" />
                            Fix
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
