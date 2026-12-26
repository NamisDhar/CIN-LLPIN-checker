import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { ResultCard } from './components/ResultCard';
import { ResultTable } from './components/ResultTable';
import { SummaryMetrics } from './components/SummaryMetrics';
import { FormatReference } from './components/FormatReference';
import { EmptyState } from './components/EmptyState';
import { summarizeBatch, validateBatch } from './utils/validator';
import { ERRORS_DEMO_LIST, LARGE_BATCH_SAMPLE, MIXED_SAMPLE_LIST } from './utils/samples';

describe('UI render smoke tests', () => {
  it('renders App empty state without runtime errors', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain('CIN &amp; LLPIN Checker');
    expect(html).toContain('File');
    expect(html).toContain('100% Client-Side');
    expect(html).toContain('Load Mixed Examples');
    expect(html).toContain('Load Errors Demo');
    expect(html).toContain('Expected Identifier Formats');
    expect(html).toContain('MCA21 Code Reference Guide');
  });

  it('renders EmptyState and FormatReference cleanly', () => {
    const emptyHtml = renderToStaticMarkup(
      <EmptyState onLoadMixed={() => {}} onLoadErrors={() => {}} />,
    );
    expect(emptyHtml).toContain('CIN — 21 Characters');
    expect(emptyHtml).toContain('LLPIN — 8 Characters');

    const refHtml = renderToStaticMarkup(<FormatReference />);
    expect(refHtml).toContain('Recognized Company Type Codes (13)');
    expect(refHtml).toContain('Indian State &amp; UT RoC Codes');
  });

  it('renders SummaryMetrics, ResultCard, and ResultTable for mixed samples', () => {
    const results = validateBatch(MIXED_SAMPLE_LIST, { currentYear: 2026 });
    const summary = summarizeBatch(results);

    const metricsHtml = renderToStaticMarkup(
      <SummaryMetrics summary={summary} activeFilter="all" onSelectFilter={() => {}} />,
    );
    expect(metricsHtml).toContain('Total Checked');
    expect(metricsHtml).toContain('100% passed format checks');

    const cinCardHtml = renderToStaticMarkup(<ResultCard result={results[0]} />);
    expect(cinCardHtml).toContain('L17110MH1973PLC019786');
    expect(cinCardHtml).toContain('Valid CIN');
    expect(cinCardHtml).toContain('Maharashtra');
    expect(cinCardHtml).toContain('RoC Mumbai-I / II, Pune, Nagpur');
    expect(cinCardHtml).toContain('Public Limited Company');

    const llpinCardHtml = renderToStaticMarkup(<ResultCard result={results[7]} />);
    expect(llpinCardHtml).toContain('AAA-1234');
    expect(llpinCardHtml).toContain('Valid LLPIN');
    expect(llpinCardHtml).toContain('MCA21 Master Data Note');
    expect(llpinCardHtml).toContain('mca.gov.in');

    const tableHtml = renderToStaticMarkup(<ResultTable results={results} />);
    expect(tableHtml).toContain('L17110MH1973PLC019786');
    expect(tableHtml).toContain('AAA-1234');
  });

  it('renders invalid error cards, duplicate badge, and one-click fix button for error demo', () => {
    const results = validateBatch(ERRORS_DEMO_LIST, { currentYear: 2026 });
    const allCardsHtml = renderToStaticMarkup(
      <>
        {results.map((r) => (
          <ResultCard key={r.id} result={r} onApplyFix={() => {}} />
        ))}
      </>,
    );
    expect(allCardsHtml).toContain('Fix to AAA-1234');
    expect(allCardsHtml).toContain('Duplicate of #11');
    expect(allCardsHtml).toContain('Unrecognized company type code: XYZ');
    expect(allCardsHtml).toContain('cannot be in the future');
    expect(allCardsHtml).toContain('not a recognized Indian ROC state code');
  });

  it('renders 120-line batch in table view without errors', () => {
    const results = validateBatch(LARGE_BATCH_SAMPLE, { currentYear: 2026 });
    const tableHtml = renderToStaticMarkup(<ResultTable results={results.slice(0, 50)} />);
    expect(tableHtml).toContain('<table');
    expect(tableHtml.match(/<tr/g)?.length).toBe(51); // 1 header + 50 rows
  });

  it('renders Hindi UI labels cleanly', () => {
    const refHtml = renderToStaticMarkup(<FormatReference language="hi" />);
    expect(refHtml).toContain('MCA21 कोड संदर्भ गाइड');
    const emptyHtml = renderToStaticMarkup(
      <EmptyState language="hi" onLoadMixed={() => {}} onLoadErrors={() => {}} />,
    );
    expect(emptyHtml).toContain('अपेक्षित कोड फ़ॉर्मैट');
  });
});
