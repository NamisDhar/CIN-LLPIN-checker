import { useDeferredValue, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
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
  XCircle,
} from 'lucide-react';
import { Header } from './components/Header';
import { SummaryMetrics, type FilterType } from './components/SummaryMetrics';
import { QuickFormatGuide } from './components/QuickFormatGuide';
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
  const resultsRef = useRef<HTMLDivElement>(null);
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

  const handleCheckNumbers = () => {
    if (!inputText.trim()) {
      textareaRef.current?.focus();
      return;
    }
    setActiveFilter('all');
    setSearchQuery('');
    setVisibleLimit(PAGE_SIZE);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        {/* Clean above-the-fold Hero: Headline + crisp one-line explanation */}
        <div className="mb-5 sm:mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[32px]">
            {t.heroTitle}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#334155] sm:text-base">
            {t.heroSubtitle}
          </p>
        </div>

        {/* Input Card with primary "Check Numbers" button — immediately visible above the fold */}
        <section className="mb-4 overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.05)] transition-shadow focus-within:border-[#1E3A8A] focus-within:ring-2 focus-within:ring-[#1E3A8A]/10">
          {/* Top toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 sm:px-5">
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="identifier-input"
                className="text-sm font-semibold text-[#0F172A]"
              >
                {t.inputLabel}
              </label>
              {nonEmptyLines > 0 && (
                <span className="rounded-full bg-[#E2E8F0] px-2.5 py-0.5 text-xs font-semibold text-[#1E293B] tabular-nums">
                  {nonEmptyLines.toLocaleString('en-IN')}{' '}
                  {nonEmptyLines === 1 ? t.entrySingular : t.entryPlural}
                </span>
              )}
              {isPending && (
                <span className="text-xs font-medium text-[#1E3A8A]">{t.validating}</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleLoadSample(MIXED_SAMPLE_LIST)}
                className="cursor-pointer rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-medium text-[#1E293B] transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
              >
                {t.loadMixed}
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample(ERRORS_DEMO_LIST)}
                className="cursor-pointer rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-medium text-[#1E293B] transition-colors hover:border-[#DC2626] hover:text-[#B91C1C]"
              >
                {t.loadErrors}
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample(LARGE_BATCH_SAMPLE)}
                className="hidden cursor-pointer rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-medium text-[#1E293B] transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A] sm:inline-block"
              >
                {t.loadBatch}
              </button>
              {inputText.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#475569] transition-colors hover:bg-[#FEF2F2] hover:text-[#B91C1C]"
                  title="Clear input"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t.clear}</span>
                </button>
              )}
            </div>
          </div>

          {/* Monospace textarea strictly for CIN / LLPIN codes */}
          <textarea
            ref={textareaRef}
            id="identifier-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                handleCheckNumbers();
              }
            }}
            rows={4}
            spellCheck={false}
            autoComplete="off"
            placeholder={'L17110MH1973PLC019786\nU72900DL2019PTC345678\nAAA-1234'}
            className="font-mono-code thin-scroll block w-full resize-y border-0 bg-white px-4 py-3.5 text-[15px] leading-relaxed text-[#0F172A] placeholder:text-[#64748B] focus:outline-none sm:px-5 sm:text-base"
          />

          {/* Primary Action & Options Bar — stays visible above the fold on mobile & laptop */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC]/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
              <label
                className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#334155] select-none"
                title="Off by default so missing hyphens in LLPINs are flagged clearly."
              >
                <input
                  type="checkbox"
                  checked={autoFormatLlpin}
                  onChange={(e) => setAutoFormatLlpin(e.target.checked)}
                  className="h-4 w-4 cursor-pointer rounded border-[#94A3B8] accent-[#1E3A8A]"
                />
                <span>
                  {t.autoFormatLabel}{' '}
                  <span className="font-mono-code text-xs text-[#475569]">{t.autoFormatHint}</span>
                </span>
              </label>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#475569]">
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#059669]" />
                <span className="sm:hidden">{t.mobilePrivacy}</span>
                <span className="hidden sm:inline">{t.desktopPrivacy}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckNumbers}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1D4ED8] focus:ring-2 focus:ring-[#1E3A8A]/30 focus:outline-none sm:w-auto"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{t.checkNumbers}</span>
            </button>
          </div>
        </section>

        {/* Subtle collapsible quick format reference */}
        <div className="mb-6">
          <QuickFormatGuide language={language} />
        </div>

        {/* Results or Friendly Empty State */}
        {allResults.length === 0 ? (
          <EmptyState
            language={language}
            onLoadMixed={() => handleLoadSample(MIXED_SAMPLE_LIST)}
            onLoadErrors={() => handleLoadSample(ERRORS_DEMO_LIST)}
          />
        ) : (
          <div ref={resultsRef} className="scroll-mt-20 space-y-5">
            {/* Compact sticky summary bar for large batches (10+ entries) */}
            {summary.total >= 10 && (
              <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#CBD5E1] bg-white/95 px-4 py-2.5 text-sm shadow-xs backdrop-blur-sm sm:px-5">
                <div className="flex flex-wrap items-center gap-3 tabular-nums sm:gap-5">
                  <span className="font-semibold text-[#0F172A]">
                    Total: {summary.total.toLocaleString('en-IN')}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#047857]">
                    <CheckCircle2 className="h-4 w-4" />
                    Valid: {summary.valid.toLocaleString('en-IN')}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#B91C1C]">
                    <XCircle className="h-4 w-4" />
                    Invalid: {summary.invalid.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => downloadCsv(filteredResults)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1E3A8A] transition-colors hover:bg-[#DBEAFE]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.exportCsv}</span>
                </button>
              </div>
            )}

            <SummaryMetrics
              summary={summary}
              activeFilter={activeFilter}
              onSelectFilter={handleFilterChange}
              language={language}
            />

            {/* Filter, Search, View & Export Toolbar */}
            <div className="flex flex-col gap-3 rounded-xl border border-[#CBD5E1] bg-white p-3.5 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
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
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#1E3A8A] text-white'
                          : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0] hover:text-[#0F172A]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-xs leading-none tabular-nums ${
                          active ? 'bg-white/20 text-white' : 'bg-white text-[#334155]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search + View Toggle + Actions */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative min-w-[180px] flex-1 sm:flex-initial">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    aria-label="Search validation results"
                    className="h-9 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] pl-9 pr-8 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1E3A8A] focus:bg-white focus:outline-none sm:w-56"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#64748B] hover:text-[#0F172A]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* View Mode Toggle */}
                <div
                  className="inline-flex rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-0.5"
                  role="group"
                  aria-label="View mode"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('cards')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      viewMode === 'cards'
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{t.cardsView}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      viewMode === 'table'
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{t.tableView}</span>
                  </button>
                </div>

                {summary.valid > 0 && (
                  <button
                    type="button"
                    onClick={handleCopyValidCodes}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#334155] transition-colors hover:bg-[#F8FAFC]"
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
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#334155] transition-colors hover:bg-[#F8FAFC]"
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
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.exportCsv}</span>
                </button>
              </div>
            </div>

            {/* Filtered count subtitle */}
            {(activeFilter !== 'all' || searchQuery.trim() !== '') && (
              <p className="text-sm text-[#475569]">
                Showing <strong className="text-[#0F172A] tabular-nums">{filteredResults.length}</strong> of{' '}
                <strong className="text-[#0F172A] tabular-nums">{summary.total}</strong> numbers
                {searchQuery.trim() && (
                  <>
                    {' '}
                    matching <span className="font-semibold text-[#0F172A]">“{searchQuery.trim()}”</span>
                  </>
                )}
              </p>
            )}

            {/* Results List with generous spacing */}
            {filteredResults.length === 0 ? (
              <div className="rounded-xl border border-[#CBD5E1] bg-white px-6 py-10 text-center">
                <p className="text-base font-semibold text-[#0F172A]">{t.noMatchesTitle}</p>
                <p className="mt-1.5 text-sm text-[#475569]">{t.noMatchesBody}</p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 cursor-pointer rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-semibold text-[#1E3A8A] hover:bg-[#F8FAFC]"
                >
                  {t.resetFilters}
                </button>
              </div>
            ) : viewMode === 'cards' ? (
              <div className="space-y-4">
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

            {/* Pagination for large batches */}
            {hasMore && (
              <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-[#CBD5E1] bg-white px-5 py-4 sm:flex-row">
                <span className="text-sm text-[#334155]">
                  Showing{' '}
                  <strong className="text-[#0F172A] tabular-nums">{displayedResults.length}</strong> of{' '}
                  <strong className="text-[#0F172A] tabular-nums">{filteredResults.length}</strong>{' '}
                  results
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                    className="cursor-pointer rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                  >
                    Show {Math.min(PAGE_SIZE, filteredResults.length - visibleLimit)} more
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleLimit(filteredResults.length)}
                    className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold text-[#1E3A8A] hover:bg-[#EFF6FF]"
                  >
                    Show all ({filteredResults.length})
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Full Format Reference Section */}
        <div className="mt-10">
          <FormatReference language={language} />
        </div>
      </main>

      <footer className="border-t border-[#E2E8F0] bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-sm text-[#475569] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            <strong className="font-semibold text-[#0F172A]">FileSure</strong> — {t.footerLeft}
          </p>
          <p>
            {t.footerRightPrefix}
            <a
              href={MCA_MASTER_DATA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A] underline-offset-2 hover:underline"
            >
              <span>{t.footerMcaLink}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  );
}
