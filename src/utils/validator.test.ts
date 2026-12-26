import { describe, expect, it } from 'vitest';
import {
  ALTERNATE_STATE_NOTE_MAP,
  COMPANY_TYPE_MAP,
  formatBatchSummaryForSharing,
  LLPIN_MASTER_DATA_NOTE,
  ROC_JURISDICTION_MAP,
  STATE_CODE_MAP,
  summarizeBatch,
  validateBatch,
  validateIdentifier,
} from './validator';
import { buildCsvContent } from './csv';
import { ERRORS_DEMO_LIST, LARGE_BATCH_SAMPLE, MIXED_SAMPLE_LIST } from './samples';

describe('CIN validation', () => {
  it('accepts valid listed CIN and decodes every segment', () => {
    const res = validateIdentifier('L17110MH1973PLC019786', 1, { currentYear: 2026 });
    expect(res.isValid).toBe(true);
    expect(res.kind).toBe('CIN');
    expect(res.errors).toHaveLength(0);
    expect(res.cinDetails).toEqual({
      listingStatusCode: 'L',
      listingStatus: 'Listed on stock exchange',
      industryCode: '17110',
      stateCode: 'MH',
      stateName: 'Maharashtra',
      rocOffice: 'RoC Mumbai-I / II, Pune, Nagpur',
      stateNote: undefined,
      incorporationYear: 1973,
      companyTypeCode: 'PLC',
      companyType: 'Public Limited Company',
      registrationNumber: '019786',
    });
    expect(res.segments).toHaveLength(6);
    expect(res.segments.every((s) => s.status === 'valid')).toBe(true);
  });

  it('trims whitespace and uppercases lowercase input', () => {
    const res = validateIdentifier('  u72900dl2019ptc345678  ', 3, { currentYear: 2026 });
    expect(res.isValid).toBe(true);
    expect(res.normalized).toBe('U72900DL2019PTC345678');
    expect(res.lineNumber).toBe(3);
    expect(res.cinDetails?.listingStatusCode).toBe('U');
    expect(res.cinDetails?.stateName).toBe('Delhi');
  });

  it('accepts all documented company type codes', () => {
    for (const code of Object.keys(COMPANY_TYPE_MAP)) {
      const cin = `U72900MH2020${code}123456`;
      const res = validateIdentifier(cin, 1, { currentYear: 2026 });
      expect(res.isValid, `Expected ${code} to be valid`).toBe(true);
      expect(res.cinDetails?.companyType).toBe(COMPANY_TYPE_MAP[code]);
    }
  });

  it('accepts all documented Indian state/UT codes including alternate MCA codes', () => {
    for (const code of Object.keys(STATE_CODE_MAP)) {
      const cin = `U72900${code}2020PTC123456`;
      const res = validateIdentifier(cin, 1, { currentYear: 2026 });
      expect(res.isValid, `Expected state ${code} to be valid`).toBe(true);
      expect(res.cinDetails?.stateName).toBe(STATE_CODE_MAP[code]);
    }
  });

  it('flags invalid listing status character', () => {
    const res = validateIdentifier('X17110MH1973PLC019786', 1, { currentYear: 2026 });
    expect(res.isValid).toBe(false);
    expect(res.errors[0].message).toBe(
      "First character 'X' is invalid (expected 'L' for Listed or 'U' for Unlisted)",
    );
    expect(res.segments[0].status).toBe('invalid');
    expect(res.segments[1].status).toBe('valid');
  });

  it('flags non-digit industry code with lookalike hint', () => {
    const res = validateIdentifier('U17O10MH2018PTC123456', 1, { currentYear: 2026 });
    expect(res.isValid).toBe(false);
    expect(res.errors[0].message).toBe(
      "Industry code '17O10' must contain only digits (characters 2–6)",
    );
    expect(res.errors[0].hint).toContain("'O'");
  });

  it('flags unrecognized state code', () => {
    const res = validateIdentifier('U72900ZZ2020PTC123456', 1, { currentYear: 2026 });
    expect(res.isValid).toBe(false);
    expect(res.errors[0].message).toBe(
      "State code 'ZZ' is not a recognized Indian ROC state code",
    );
  });

  it('flags future year and year earlier than 1850', () => {
    const future = validateIdentifier('U62099KA2030PTC412345', 1, { currentYear: 2026 });
    expect(future.isValid).toBe(false);
    expect(future.errors[0].message).toContain('cannot be in the future');

    const old = validateIdentifier('U62099KA1849PTC412345', 1, { currentYear: 2026 });
    expect(old.isValid).toBe(false);
    expect(old.errors[0].message).toContain('earlier than 1850');

    const boundaryLow = validateIdentifier('U62099KA1850PTC412345', 1, { currentYear: 2026 });
    expect(boundaryLow.isValid).toBe(true);

    const boundaryHigh = validateIdentifier('U62099KA2026PTC412345', 1, { currentYear: 2026 });
    expect(boundaryHigh.isValid).toBe(true);
  });

  it('flags unrecognized 3-letter company type code instead of silently passing', () => {
    const res = validateIdentifier('U72900MH2021XYZ654321', 1, { currentYear: 2026 });
    expect(res.isValid).toBe(false);
    expect(res.errors[0].message).toBe('Unrecognized company type code: XYZ');
    expect(res.segments[4].status).toBe('invalid');
  });

  it('flags non-digit registration number', () => {
    const res = validateIdentifier('U72900MH2020PTC12O456', 1, { currentYear: 2026 });
    expect(res.isValid).toBe(false);
    expect(res.errors[0].field).toBe('Registration No');
    expect(res.segments[5].status).toBe('invalid');
  });
});

describe('LLPIN validation', () => {
  it('accepts valid LLPIN and includes MCA master data disclaimer', () => {
    const res = validateIdentifier('aaa-1234');
    expect(res.isValid).toBe(true);
    expect(res.kind).toBe('LLPIN');
    expect(res.normalized).toBe('AAA-1234');
    expect(res.llpinDetails?.note).toBe(LLPIN_MASTER_DATA_NOTE);
  });

  it('strictly flags missing hyphen by default with helpful hint and suggestedFix', () => {
    const res = validateIdentifier('AAA1234');
    expect(res.isValid).toBe(false);
    expect(res.kind).toBe('LLPIN');
    expect(res.suggestedFix).toBe('AAA-1234');
    expect(res.errors[0].message).toBe(
      'LLPIN requires a hyphen after the first 3 letters, e.g., AAA-1234',
    );
    expect(res.segments[1].status).toBe('missing');
  });

  it('auto-formats missing hyphen only when autoFormatLlpin is true', () => {
    const res = validateIdentifier('aab5678', 1, { autoFormatLlpin: true });
    expect(res.isValid).toBe(true);
    expect(res.autoFormatted).toBe(true);
    expect(res.normalized).toBe('AAB-5678');
  });

  it('flags malformed 8-character LLPIN segments cleanly', () => {
    const res = validateIdentifier('AA1-12A4');
    expect(res.isValid).toBe(false);
    expect(res.errors).toHaveLength(2);
    expect(res.segments[0].status).toBe('invalid');
    expect(res.segments[1].status).toBe('valid');
    expect(res.segments[2].status).toBe('invalid');
  });
});

describe('Length errors, blank lines, and duplicates', () => {
  it('reports exact length mismatch', () => {
    const res = validateIdentifier('U72900DL2019PTC34567');
    expect(res.isValid).toBe(false);
    expect(res.errors[0].message).toBe(
      'Length is 20 characters (expected 21 for CIN or 8 for LLPIN)',
    );
  });

  it('ignores blank lines and detects duplicates in batch', () => {
    const input = `
      L17110MH1973PLC019786

      AAA-1234
      l17110mh1973plc019786
      BAD
    `;
    const results = validateBatch(input, { currentYear: 2026 });
    expect(results).toHaveLength(4);
    expect(results[2].duplicateOfLine).toBe(2);

    const summary = summarizeBatch(results);
    expect(summary.total).toBe(4);
    expect(summary.valid).toBe(3);
    expect(summary.invalid).toBe(1);
    expect(summary.cinCount).toBe(2);
    expect(summary.llpinCount).toBe(1);
    expect(summary.unknownCount).toBe(1);
    expect(summary.duplicateCount).toBe(1);
  });
});

describe('Sample datasets and CSV export', () => {
  it('validates MIXED_SAMPLE_LIST with 100% valid entries (7 CIN, 3 LLPIN)', () => {
    const results = validateBatch(MIXED_SAMPLE_LIST, { currentYear: 2026 });
    const summary = summarizeBatch(results);
    expect(summary.total).toBe(10);
    expect(summary.valid).toBe(10);
    expect(summary.invalid).toBe(0);
    expect(summary.cinCount).toBe(7);
    expect(summary.llpinCount).toBe(3);
  });

  it('exercises diverse error cases in ERRORS_DEMO_LIST including duplicate and fix suggestion', () => {
    const results = validateBatch(ERRORS_DEMO_LIST, { currentYear: 2026 });
    const summary = summarizeBatch(results);
    expect(summary.total).toBe(12);
    expect(summary.invalid).toBe(10);
    expect(summary.valid).toBe(2);
    expect(summary.duplicateCount).toBe(1);
    expect(results.some((r) => r.suggestedFix === 'AAA-1234')).toBe(true);
  });

  it('handles 120-line batch and builds UTF-8 BOM CSV with escaped values', () => {
    const results = validateBatch(LARGE_BATCH_SAMPLE, { currentYear: 2026 });
    expect(results).toHaveLength(120);
    const csv = buildCsvContent(results);
    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).toContain('"Line"'.replace(/"/g, ''));
    expect(csv).toContain('RoC Jurisdiction');
    expect(csv.split('\n').length).toBe(121);
  });

  it('maps every Indian state/UT code to an RoC jurisdiction and notes alternate codes', () => {
    for (const code of Object.keys(STATE_CODE_MAP)) {
      expect(ROC_JURISDICTION_MAP[code], `Missing RoC office for ${code}`).toBeTruthy();
    }
    const ts = validateIdentifier('U72900TS2020PTC123456', 1, { currentYear: 2026 });
    expect(ts.isValid).toBe(true);
    expect(ts.cinDetails?.stateNote).toBe(ALTERNATE_STATE_NOTE_MAP.TS);
    expect(ts.cinDetails?.rocOffice).toBe('RoC Hyderabad');
  });

  it('formats WhatsApp/client-ready summary with IST date and MCA21 link', () => {
    const results = validateBatch(ERRORS_DEMO_LIST, { currentYear: 2026 });
    const summaryText = formatBatchSummaryForSharing(results);
    expect(summaryText).toContain('FileSure — CIN & LLPIN Check Summary');
    expect(summaryText).toContain('IST');
    expect(summaryText).toContain('Issues Requiring Attention');
    expect(summaryText).toContain('mca.gov.in');
  });
});
