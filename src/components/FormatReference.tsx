import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import {
  ALTERNATE_STATE_NOTE_MAP,
  COMPANY_TYPE_MAP,
  ROC_JURISDICTION_MAP,
  STATE_CODE_MAP,
} from '../utils/validator';
import { TRANSLATIONS, type Language } from '../utils/i18n';

interface FormatReferenceProps {
  language?: Language;
}

export function FormatReference({ language = 'en' }: FormatReferenceProps) {
  const [showStates, setShowStates] = useState(false);
  const t = TRANSLATIONS[language];

  const companyEntries = Object.entries(COMPANY_TYPE_MAP);
  const stateEntries = Object.entries(STATE_CODE_MAP).sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <section
      id="format-reference"
      className="scroll-mt-24 rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
    >
      <div className="flex items-center gap-2.5 border-b border-[#F1F5F9] pb-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1E3A8A]">
          <BookOpen className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-base font-semibold text-[#0F172A]">{t.refTitle}</h2>
          <p className="text-xs text-[#64748B]">{t.refSubtitle}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        {/* CIN anatomy table */}
        <div>
          <h3 className="text-xs font-semibold tracking-wide text-[#0F172A] uppercase">
            CIN Anatomy (21 Characters)
          </h3>
          <div className="mt-3 overflow-hidden rounded-lg border border-[#E2E8F0]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-[#64748B]">
                <tr className="border-b border-[#E2E8F0]">
                  <th className="px-3 py-2 font-semibold">Position</th>
                  <th className="px-3 py-2 font-semibold">Segment</th>
                  <th className="px-3 py-2 font-semibold">Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] text-[#334155]">
                <tr>
                  <td className="font-mono-code px-3 py-2 text-[#1E3A8A]">1</td>
                  <td className="px-3 py-2 font-medium text-[#0F172A]">Listing Status</td>
                  <td className="px-3 py-2">
                    <code className="font-mono-code">L</code> (Listed on NSE/BSE) or{' '}
                    <code className="font-mono-code">U</code> (Unlisted)
                  </td>
                </tr>
                <tr>
                  <td className="font-mono-code px-3 py-2 text-[#1E3A8A]">2–6</td>
                  <td className="px-3 py-2 font-medium text-[#0F172A]">Industry Code</td>
                  <td className="px-3 py-2">5 numeric digits (NIC-2004 / NIC-2008)</td>
                </tr>
                <tr>
                  <td className="font-mono-code px-3 py-2 text-[#1E3A8A]">7–8</td>
                  <td className="px-3 py-2 font-medium text-[#0F172A]">State / RoC</td>
                  <td className="px-3 py-2">Valid 2-letter Indian state/UT code</td>
                </tr>
                <tr>
                  <td className="font-mono-code px-3 py-2 text-[#1E3A8A]">9–12</td>
                  <td className="px-3 py-2 font-medium text-[#0F172A]">Year</td>
                  <td className="px-3 py-2">4-digit incorporation year (1850–current year)</td>
                </tr>
                <tr>
                  <td className="font-mono-code px-3 py-2 text-[#1E3A8A]">13–15</td>
                  <td className="px-3 py-2 font-medium text-[#0F172A]">Company Type</td>
                  <td className="px-3 py-2">Recognized 3-letter MCA21 ownership code</td>
                </tr>
                <tr>
                  <td className="font-mono-code px-3 py-2 text-[#1E3A8A]">16–21</td>
                  <td className="px-3 py-2 font-medium text-[#0F172A]">Reg. Number</td>
                  <td className="px-3 py-2">6 numeric digits assigned by RoC</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="mt-5 text-xs font-semibold tracking-wide text-[#0F172A] uppercase">
            LLPIN Format (8 Characters)
          </h3>
          <p className="mt-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs leading-relaxed text-[#475569]">
            Exact format <code className="font-mono-code font-semibold text-[#0F172A]">AAA-1234</code>: 3 uppercase letters, a hyphen (<code className="font-mono-code">-</code>), and 4 digits assigned under the LLP Act, 2008. Unlike CINs, LLPINs do not encode listing status, state, year, or entity class.
          </p>
        </div>

        {/* Company type dictionary */}
        <div>
          <h3 className="text-xs font-semibold tracking-wide text-[#0F172A] uppercase">
            Recognized Company Type Codes ({companyEntries.length})
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {companyEntries.map(([code, name]) => (
              <div
                key={code}
                className="flex items-start gap-2 rounded-md border border-[#F1F5F9] bg-[#F8FAFC]/70 px-2.5 py-1.5 text-xs"
              >
                <span className="font-mono-code shrink-0 rounded bg-white px-1.5 py-0.5 font-semibold text-[#1E3A8A] ring-1 ring-[#E2E8F0]">
                  {code}
                </span>
                <span className="leading-snug text-[#334155]">{name}</span>
              </div>
            ))}
          </div>

          {/* Practical Indian entity clarifications */}
          <div className="mt-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/80 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
              <HelpCircle className="h-3.5 w-3.5 text-[#1E3A8A]" />
              <span>{t.entityClarificationsTitle}</span>
            </div>
            <ul className="mt-2 space-y-1 text-[11px] leading-relaxed text-[#475569]">
              <li>
                <strong className="text-[#0F172A]">Proprietorship / HUF:</strong> No CIN or LLPIN — use PAN, GSTIN, or Udyam Registration.
              </li>
              <li>
                <strong className="text-[#0F172A]">Partnership Firm:</strong> Registered with the state Registrar of Firms (no LLPIN unless converted to LLP).
              </li>
              <li>
                <strong className="text-[#0F172A]">Trust / Society:</strong> No CIN; only Section 8 non-profit companies carry a CIN (<code className="font-mono-code">NPL</code>).
              </li>
              <li>
                <strong className="text-[#0F172A]">Multi-RoC States:</strong> In <code className="font-mono-code">MH</code>, <code className="font-mono-code">DL</code>, <code className="font-mono-code">TN</code>, <code className="font-mono-code">UP</code>, and <code className="font-mono-code">WB</code>, exact RoC office depends on district/PIN code on MCA21.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Expandable State / RoC dictionary */}
      <div className="mt-5 border-t border-[#F1F5F9] pt-4">
        <button
          type="button"
          onClick={() => setShowStates((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#1E3A8A] hover:text-[#1D4ED8]"
        >
          {showStates ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          <span>
            {showStates ? t.hideAllStates : t.viewAllStates} {stateEntries.length} Indian State &amp; UT RoC Codes
          </span>
        </button>

        {showStates && (
          <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
            {stateEntries.map(([code, name]) => (
              <div
                key={code}
                className="flex flex-col rounded-md border border-[#F1F5F9] bg-[#F8FAFC]/60 px-2.5 py-2 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono-code font-semibold text-[#1E3A8A]">{code}</span>
                  <span className="font-medium text-[#0F172A]">{name}</span>
                  {ALTERNATE_STATE_NOTE_MAP[code] && (
                    <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-medium text-[#B45309]">
                      alt
                    </span>
                  )}
                </div>
                <span className="mt-0.5 pl-7 text-[11px] text-[#64748B]">
                  {ROC_JURISDICTION_MAP[code]}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
