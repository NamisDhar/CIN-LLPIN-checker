import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { ResultCard } from './components/ResultCard';
import { ResultTable } from './components/ResultTable';
import { SummaryMetrics } from './components/SummaryMetrics';
import { FormatReference } from './components/FormatReference';
import { QuickFormatGuide } from './components/QuickFormatGuide';
import { EmptyState } from './components/EmptyState';
import { summarizeBatch, validateBatch } from './utils/validator';
import { ERRORS_DEMO_LIST, LARGE_BATCH_SAMPLE, MIXED_SAMPLE_LIST } from './utils/samples';

describe('UI render smoke tests', () => {
  it('renders App empty state with Check Numbers button and collapsible guide', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain('CIN &amp; LLPIN Checker');
    expect(html).toContain('Check Numbers');
    expect(html).toContain('How a CIN / LLPIN is structured');
    expect(html).toContain('L17110MH1973PLC019786');
    expect(html).toContain('AAA-1234');
    expect(html).toContain('Try sample list');
    expect(html).toContain('See error examples');
    expect(html).toContain('Ready whenever you are');
    expect(html).toContain('Full MCA21 Code Reference');
  });

  it('renders QuickFormatGuide, EmptyState, and FormatReference cleanly', () => {
    const guideHtml = renderToStaticMarkup(<QuickFormatGuide />);
    expect(guideHtml).toContain('How a CIN / LLPIN is structured');
    expect(guideHtml).toContain('L17110MH1973PLC019786 · AAA-1234');

    const emptyHtml = renderToStaticMarkup(
      <EmptyState onLoadMixed={() => {}} onLoadErrors={() => {}} />,
    );
    expect(emptyHtml).toContain('Try sample list');
    expect(emptyHtml).toContain('See error examples');

    const refHtml = renderToStaticMarkup(<FormatReference />);
    expect(refHtml).toContain('Recognized Company Type Codes (13)');
    expect(refHtml).toContain('Indian State &amp; UT RoC Codes');
  });

  it('renders scannable Status + Entity badges in ResultCard and ResultTable', () => {
    const results = validateBatch(MIXED_SAMPLE_LIST, { currentYear: 2026 });
    const summary = summarizeBatch(results);

    const metricsHtml = renderToStaticMarkup(
      <SummaryMetrics summary={summary} activeFilter="all" onSelectFilter={() => {}} />,
    );
    expect(metricsHtml).toContain('Total Checked');
    expect(metricsHtml).toContain('100% passed checks');

    const cinCardHtml = renderToStaticMarkup(<ResultCard result={results[0]} />);
    expect(cinCardHtml).toContain('L17110MH1973PLC019786');
    expect(cinCardHtml).toContain('Valid');
    expect(cinCardHtml).toContain('Company');
    expect(cinCardHtml).toContain('Maharashtra');
    expect(cinCardHtml).toContain('RoC Mumbai-I / II, Pune, Nagpur');
    expect(cinCardHtml).toContain('Public Limited Company');

    const llpinCardHtml = renderToStaticMarkup(<ResultCard result={results[7]} />);
    expect(llpinCardHtml).toContain('AAA-1234');
    expect(llpinCardHtml).toContain('Valid');
    expect(llpinCardHtml).toContain('LLP');
    expect(llpinCardHtml).toContain('mca.gov.in');

    const tableHtml = renderToStaticMarkup(<ResultTable results={results} />);
    expect(tableHtml).toContain('L17110MH1973PLC019786');
    expect(tableHtml).toContain('AAA-1234');
  });

  it('renders plain-English errors, How to fix line, duplicate badge, and fix button', () => {
    const results = validateBatch(ERRORS_DEMO_LIST, { currentYear: 2026 });
    const allCardsHtml = renderToStaticMarkup(
      <>
        {results.map((r) => (
          <ResultCard key={r.id} result={r} onApplyFix={() => {}} />
        ))}
      </>,
    );
    expect(allCardsHtml).toContain('Change to');
    expect(allCardsHtml).toContain('AAA-1234');
    expect(allCardsHtml).toContain('Same as line');
    expect(allCardsHtml).toContain('How to fix:');
    expect(allCardsHtml).toContain('Unrecognized company type code: XYZ');
    expect(allCardsHtml).toContain('cannot be in the future');
    expect(allCardsHtml).toContain('Too short: 20 characters entered, a CIN must be 21.');
    expect(allCardsHtml).toContain('not a recognized Indian state code');
  });

  it('renders 120-line batch in table view without errors', () => {
    const results = validateBatch(LARGE_BATCH_SAMPLE, { currentYear: 2026 });
    const tableHtml = renderToStaticMarkup(<ResultTable results={results.slice(0, 50)} />);
    expect(tableHtml).toContain('<table');
    expect(tableHtml.match(/<tr/g)?.length).toBe(51); // 1 header + 50 rows
  });

  it('renders Hindi UI labels cleanly', () => {
    const refHtml = renderToStaticMarkup(<FormatReference language="hi" />);
    expect(refHtml).toContain('पूरा MCA21 कोड संदर्भ');
    const emptyHtml = renderToStaticMarkup(
      <EmptyState language="hi" onLoadMixed={() => {}} onLoadErrors={() => {}} />,
    );
    expect(emptyHtml).toContain('शुरू करने के लिए तैयार');
  });
});
