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
    <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
      <div className="thin-scroll overflow-x-auto">
        <table className="w-full min-w-[840px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold tracking-wide text-[#64748B] uppercase">
              <th className="py-3 pl-4 pr-2">#</th>
              <th className="px-3 py-3">Identifier</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">{t.listingStatus}</th>
              <th className="px-3 py-3">State &amp; RoC</th>
              <th className="px-3 py-3">Year</th>
              <th className="px-3 py-3">{t.companyType}</th>
              <th className="py-3 pl-3 pr-4">Details / Errors</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {results.map((r) => (
              <tr
                key={r.id}
                className={r.isValid ? 'hover:bg-[#F8FAFC]/70' : 'bg-[#FEF2F2]/35 hover:bg-[#FEF2F2]/60'}
              >
                <td className="font-mono-code py-3 pl-4 pr-2 text-xs text-[#64748B]">
                  {r.lineNumber}
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code font-medium tracking-[0.03em] text-[#0F172A]">
                      {r.normalized}
                    </span>
                    {r.duplicateOfLine !== undefined && (
                      <span
                        className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-medium text-[#B45309]"
                        title={`Duplicate of line #${r.duplicateOfLine}`}
                      >
                        dup
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-3 py-3 whitespace-nowrap">
                  {r.isValid ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-xs font-semibold text-[#047857]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {r.kind}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF2F2] px-2 py-0.5 text-xs font-semibold text-[#B91C1C]">
                      <XCircle className="h-3.5 w-3.5" />
                      {t.invalidLabel}
                    </span>
                  )}
                </td>
                <td className="px-3 py-3 text-xs text-[#334155]">
                  {r.cinDetails ? (
                    <span>
                      <strong className="font-mono-code mr-1 text-[#0F172A]">
                        {r.cinDetails.listingStatusCode}
                      </strong>
                      {r.cinDetails.listingStatusCode === 'L' ? 'Listed' : 'Unlisted'}
                    </span>
                  ) : (
                    <span className="text-[#94A3B8]">—</span>
                  )}
                </td>
                <td className="px-3 py-3 text-xs text-[#334155]">
                  {r.cinDetails ? (
                    <div>
                      <strong className="font-mono-code mr-1 text-[#0F172A]">
                        {r.cinDetails.stateCode}
                      </strong>
                      <span>{r.cinDetails.stateName}</span>
                      <div className="mt-0.5 text-[11px] text-[#64748B]">
                        {r.cinDetails.rocOffice}
                      </div>
                    </div>
                  ) : (
                    <span className="text-[#94A3B8]">—</span>
                  )}
                </td>
                <td className="font-mono-code px-3 py-3 text-xs text-[#334155]">
                  {r.cinDetails ? r.cinDetails.incorporationYear : <span className="text-[#94A3B8]">—</span>}
                </td>
                <td className="px-3 py-3 text-xs text-[#334155]">
                  {r.cinDetails ? (
                    <span title={r.cinDetails.companyType}>
                      <strong className="font-mono-code mr-1 text-[#0F172A]">
                        {r.cinDetails.companyTypeCode}
                      </strong>
                      <span className="text-[#64748B]">{r.cinDetails.companyType}</span>
                    </span>
                  ) : (
                    <span className="text-[#94A3B8]">—</span>
                  )}
                </td>
                <td className="py-3 pl-3 pr-4 text-xs">
                  {r.isValid && r.llpinDetails ? (
                    <span className="inline-flex items-start gap-1.5 text-[#92400E]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                      <span>MCA21 master data required for LLP details</span>
                    </span>
                  ) : r.isValid && r.cinDetails ? (
                    <span className="font-mono-code text-[#64748B]">
                      NIC {r.cinDetails.industryCode} · Reg {r.cinDetails.registrationNumber}
                    </span>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[#991B1B]">
                        {r.errors.map((e) => e.message).join(' · ')}
                      </span>
                      {r.suggestedFix && onApplyFix && (
                        <button
                          type="button"
                          onClick={() => onApplyFix(r.lineNumber, r.suggestedFix!)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-medium text-[#1E3A8A] hover:bg-[#DBEAFE]"
                        >
                          <Sparkles className="h-3 w-3" />
                          Fix
                        </button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
