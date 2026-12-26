import { useDeferredValue, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  LayoutGrid,
  List,
  Lock,
  Search,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { Header } from './components/Header';
import { SummaryMetrics, type FilterType } from './components/SummaryMetrics';
import { ResultCard } from './components/ResultCard';
import { ResultTable } from './components/ResultTable';
import { EmptyState } from './components/EmptyState';
import { FormatReference } from './components/FormatReference';
import {
  formatBatchSummaryForSharing,
  MCA_MASTER_DATA_URL,
  summarizeBatch,
  validateBatch,
  type ValidationResult,
} from './utils/validator';
import { ERRORS_DEMO_LIST, LARGE_BATCH_SAMPLE, MIXED_SAMPLE_LIST } from './utils/samples';
import { downloadCsv } from './utils/csv';
import { TRANSLATIONS, type Language } from './utils/i18n';

const PAGE_SIZE = 50;

const SEARCH_ALIASES: Record<string, string> = {
  bangalore: 'bengaluru',
  bombay: 'mumbai',
  calcutta: 'kolkata',
  madras: 'chennai',
  cochin: 'kochi',
};

function matchesSearch(r: ValidationResult, query: string): boolean {
  if (!query) return true;
  const rawQ = query.toLowerCase();
  const q = SEARCH_ALIASES[rawQ] ?? rawQ;

  if (r.normalized.toLowerCase().includes(q)) return true;
  if (r.rawInput.toLowerCase().includes(q)) return true;
  if (r.kind.toLowerCase().includes(q)) return true;
  if (r.cinDetails) {
    const d = r.cinDetails;
    if (
      d.stateCode.toLowerCase().includes(q) ||
      d.stateName.toLowerCase().includes(q) ||
      d.rocOffice.toLowerCase().includes(q) ||
      (d.stateNote && d.stateNote.toLowerCase().includes(q)) ||
      d.companyTypeCode.toLowerCase().includes(q) ||
      d.companyType.toLowerCase().includes(q) ||
      d.listingStatus.toLowerCase().includes(q) ||
      d.industryCode.includes(q) ||
      String(d.incorporationYear).includes(q) ||
      d.registrationNumber.includes(q)
    ) {
      return true;
    }
  }
  if (r.errors.some((e) => e.message.toLowerCase().includes(q) || e.field.toLowerCase().includes(q))) {
    return true;
  }
  return false;
}

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [inputText, setInputText] = useState('');
  const [autoFormatLlpin, setAutoFormatLlpin] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);
  const [copiedValid, setCopiedValid] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const t = TRANSLATIONS[language];

  const deferredInput = useDeferredValue(inputText);
  const isPending = deferredInput !== inputText;

  const allResults = useMemo(
    () => validateBatch(deferredInput, { autoFormatLlpin }),
    [deferredInput, autoFormatLlpin],
  );

  const summary = useMemo(() => summarizeBatch(allResults), [allResults]);

  const filteredResults = useMemo(() => {
    const trimmedQuery = searchQuery.trim();
    return allResults.filter((r) => {
      if (activeFilter === 'valid' && !r.isValid) return false;
      if (activeFilter === 'invalid' && r.isValid) return false;
      if (activeFilter === 'cin' && r.kind !== 'CIN') return false;
      if (activeFilter === 'llpin' && r.kind !== 'LLPIN') return false;
      return matchesSearch(r, trimmedQuery);
    });
  }, [allResults, activeFilter, searchQuery]);

  const displayedResults = useMemo(
    () => filteredResults.slice(0, visibleLimit),
    [filteredResults, visibleLimit],
  );

  const hasMore = filteredResults.length > visibleLimit;

  const handleLoadSample = (sample: string) => {
    setInputText(sample);
    setActiveFilter('all');
    setSearchQuery('');
    setVisibleLimit(PAGE_SIZE);
  };

  const handleClear = () => {
    setInputText('');
    setActiveFilter('all');
    setSearchQuery('');
    setVisibleLimit(PAGE_SIZE);
    textareaRef.current?.focus();
  };

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
    setVisibleLimit(PAGE_SIZE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleLimit(PAGE_SIZE);
  };

  const handleApplyFix = (lineNumber: number, fixedValue: string) => {
    setInputText((prev) => {
      const lines = prev.split(/\r?\n/);
      const idx = lineNumber - 1;
      if (idx >= 0 && idx < lines.length) {
        lines[idx] = fixedValue;
      }
      return lines.join('\n');
    });
  };

  const handleCopyValidCodes = async () => {
    const validCodes = allResults
      .filter((r) => r.isValid)
      .map((r) => r.normalized)
      .join('\n');
    if (!validCodes) return;
    await copyText(validCodes);
    setCopiedValid(true);
    window.setTimeout(() => setCopiedValid(false), 1800);
  };

  const handleCopySummary = async () => {
    if (allResults.length === 0) return;
    await copyText(formatBatchSummaryForSharing(allResults));
    setCopiedSummary(true);
    window.setTimeout(() => setCopiedSummary(false), 1800);
  };

  const handleJumpToReference = () => {
    document.getElementById('format-reference')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filterTabs: { key: FilterType; label: string; count: number }[] = [
    { key: 'all', label: t.filterAll, count: summary.total },
    { key: 'valid', label: t.filterValid, count: summary.valid },
    { key: 'invalid', label: t.filterInvalid, count: summary.invalid },
    { key: 'cin', label: t.filterCompany, count: summary.cinCount },
    { key: 'llpin', label: t.filterLlp, count: summary.llpinCount },
  ];

  const nonEmptyLines = allResults.length;

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onJumpToReference={handleJumpToReference}
      />

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        {/* Crisp Hero */}
        <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-7 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-medium text-[#1E3A8A]">
              <span>{t.indiaTag}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[32px]">
              {t.heroTitle}
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-[#475569] sm:text-[15px]">
              {t.heroSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#64748B] sm:hidden">
            <Lock className="h-3.5 w-3.5 text-[#059669]" />
            <span>{t.mobilePrivacy}</span>
          </div>
        </div>

        {/* Input Card — immediately above the fold */}
        <section className="mb-6 overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-shadow focus-within:border-[#1E3A8A] focus-within:ring-2 focus-within:ring-[#1E3A8A]/10">
          {/* Top toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 sm:px-5">
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="identifier-input"
                className="text-xs font-semibold tracking-wide text-[#334155] uppercase"
              >
                {t.inputLabel}
              </label>
              {nonEmptyLines > 0 && (
                <span className="font-mono-code rounded-full bg-[#E2E8F0]/80 px-2 py-0.5 text-[11px] font-medium text-[#334155]">
                  {nonEmptyLines.toLocaleString('en-IN')}{' '}
                  {nonEmptyLines === 1 ? t.entrySingular : t.entryPlural}
                </span>
              )}
              {isPending && (
                <span className="text-[11px] font-medium text-[#1E3A8A]">{t.validating}</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleLoadSample(MIXED_SAMPLE_LIST)}
                className="cursor-pointer rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#334155] transition-colors hover:border-[#1E3A8A]/40 hover:text-[#1E3A8A]"
              >
                {t.loadMixed}
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample(ERRORS_DEMO_LIST)}
                className="cursor-pointer rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#334155] transition-colors hover:border-[#DC2626]/40 hover:text-[#DC2626]"
              >
                {t.loadErrors}
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample(LARGE_BATCH_SAMPLE)}
                className="hidden cursor-pointer rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#334155] transition-colors hover:border-[#1E3A8A]/40 hover:text-[#1E3A8A] sm:inline-block"
                title="Load 120 sample entries to test batch filtering & CSV export"
              >
                {t.loadBatch}
              </button>
              {inputText.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#64748B] transition-colors hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                  title="Clear input"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t.clear}</span>
                </button>
              )}
            </div>
          </div>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            id="identifier-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={5}
            spellCheck={false}
            autoComplete="off"
            placeholder={'L17110MH1973PLC019786\nU72900DL2019PTC345678\nAAA-1234'}
            className="font-mono-code thin-scroll block w-full resize-y border-0 bg-white px-4 py-3.5 text-sm leading-relaxed text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none sm:px-5 sm:text-[15px]"
          />

          {/* Bottom options & privacy bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] bg-[#F8FAFC]/60 px-4 py-2.5 sm:px-5">
            <label
              className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#475569] select-none"
              title="Off by default so missing hyphens in LLPINs (e.g., AAA1234) are caught strictly."
            >
              <input
                type="checkbox"
                checked={autoFormatLlpin}
                onChange={(e) => setAutoFormatLlpin(e.target.checked)}
                className="h-3.5 w-3.5 cursor-pointer rounded border-[#CBD5E1] accent-[#1E3A8A]"
              />
              <span>
                {t.autoFormatLabel} <span className="text-[#94A3B8]">{t.autoFormatHint}</span>
              </span>
            </label>

            <span className="hidden items-center gap-1.5 text-[11px] text-[#64748B] sm:inline-flex">
              <Lock className="h-3 w-3 text-[#059669]" />
              {t.desktopPrivacy}
            </span>
          </div>
        </section>

        {/* Results or Empty State */}
        {allResults.length === 0 ? (
          <EmptyState
            language={language}
            onLoadMixed={() => handleLoadSample(MIXED_SAMPLE_LIST)}
            onLoadErrors={() => handleLoadSample(ERRORS_DEMO_LIST)}
          />
        ) : (
          <div className="space-y-5">
            <SummaryMetrics
              summary={summary}
              activeFilter={activeFilter}
              onSelectFilter={handleFilterChange}
              language={language}
            />

            {/* Filter, Search, View & Export Toolbar */}
            <div className="flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3 sm:p-3.5 lg:flex-row lg:items-center lg:justify-between">
              {/* Filter Pills */}
              <div
                className="thin-scroll flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0"
                role="tablist"
                aria-label="Filter results"
              >
                {filterTabs.map((tab) => {
                  const active = activeFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleFilterChange(tab.key)}
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#1E3A8A] text-white'
                          : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0F172A]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`font-mono-code rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                          active ? 'bg-white/20 text-white' : 'bg-white text-[#64748B]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search + View Toggle + Export */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative min-w-[175px] flex-1 sm:flex-initial">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    aria-label="Search validation results"
                    className="h-8 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pl-8 pr-7 text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1E3A8A] focus:bg-white focus:outline-none sm:w-52"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-[#94A3B8] hover:text-[#475569]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* View Mode Toggle */}
                <div
                  className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5"
                  role="group"
                  aria-label="View mode"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('cards')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                      viewMode === 'cards'
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-[#64748B] hover:text-[#0F172A]'
                    }`}
                    title="Card view with visual segment breakdown"
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{t.cardsView}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                      viewMode === 'table'
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-[#64748B] hover:text-[#0F172A]'
                    }`}
                    title="Compact table view for large batches"
                  >
                    <List className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{t.tableView}</span>
                  </button>
                </div>

                {summary.valid > 0 && (
                  <button
                    type="button"
                    onClick={handleCopyValidCodes}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-xs font-medium text-[#334155] transition-colors hover:bg-[#F8FAFC]"
                    title="Copy all valid normalized codes"
                  >
                    {copiedValid ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#059669]" />
                        <span className="text-[#059669]">{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{t.copyValid}</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-xs font-medium text-[#334155] transition-colors hover:bg-[#F8FAFC]"
                  title="Copy a WhatsApp / email-ready summary with IST date"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#059669]" />
                      <span className="text-[#059669]">{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{t.copySummary}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => downloadCsv(filteredResults)}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                  title="Download currently filtered results as CSV"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.exportCsv}</span>
                </button>
              </div>
            </div>

            {/* Filtered count subtitle */}
            {(activeFilter !== 'all' || searchQuery.trim() !== '') && (
              <p className="text-xs text-[#64748B]">
                Showing <strong className="font-mono-code text-[#0F172A]">{filteredResults.length}</strong> of{' '}
                <strong className="font-mono-code text-[#0F172A]">{summary.total}</strong> entries
                {searchQuery.trim() && (
                  <>
                    {' '}
                    matching <span className="font-medium text-[#0F172A]">“{searchQuery.trim()}”</span>
                  </>
                )}
              </p>
            )}

            {/* Results List */}
            {filteredResults.length === 0 ? (
              <div className="rounded-xl border border-[#E2E8F0] bg-white px-6 py-10 text-center">
                <p className="text-sm font-medium text-[#0F172A]">{t.noMatchesTitle}</p>
                <p className="mt-1 text-xs text-[#64748B]">{t.noMatchesBody}</p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-3 cursor-pointer rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#1E3A8A] hover:bg-[#F8FAFC]"
                >
                  {t.resetFilters}
                </button>
              </div>
            ) : viewMode === 'cards' ? (
              <div className="space-y-3">
                {displayedResults.map((result) => (
                  <ResultCard
                    key={result.id}
                    result={result}
                    onApplyFix={handleApplyFix}
                    language={language}
                  />
                ))}
              </div>
            ) : (
              <ResultTable
                results={displayedResults}
                onApplyFix={handleApplyFix}
                language={language}
              />
            )}

            {/* Smooth pagination for 100+ / 500+ line lists */}
            {hasMore && (
              <div className="flex flex-col items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 sm:flex-row">
                <span className="text-xs text-[#64748B]">
                  Displaying{' '}
                  <strong className="font-mono-code text-[#0F172A]">{displayedResults.length}</strong> of{' '}
                  <strong className="font-mono-code text-[#0F172A]">{filteredResults.length}</strong>{' '}
                  results
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                    className="cursor-pointer rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
                  >
                    Show {Math.min(PAGE_SIZE, filteredResults.length - visibleLimit)} more
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleLimit(filteredResults.length)}
                    className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium text-[#1E3A8A] hover:bg-[#EFF6FF]"
                  >
                    Show all ({filteredResults.length})
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Format Reference Section */}
        <div className="mt-10">
          <FormatReference language={language} />
        </div>
      </main>

      <footer className="border-t border-[#E2E8F0] bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs text-[#64748B] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            <strong className="font-semibold text-[#0F172A]">FileSure</strong> — {t.footerLeft}
          </p>
          <p>
            {t.footerRightPrefix}
            <a
              href={MCA_MASTER_DATA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-medium text-[#1E3A8A] underline-offset-2 hover:underline"
            >
              <span>{t.footerMcaLink}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  );
}
