import type { ValidationResult } from './validator';

function escapeCsvCell(value: string | number | undefined): string {
  if (value === undefined || value === null) return '';
  const str = String(value);
  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildCsvContent(results: ValidationResult[]): string {
  const headers = [
    'Line',
    'Input',
    'Normalized Code',
    'Identifier Type',
    'Status',
    'Auto-Formatted',
    'Duplicate Of Line',
    'Listing Status',
    'Industry Code (NIC)',
    'State / RoC Code',
    'State Name',
    'RoC Jurisdiction',
    'Incorporation Year',
    'Company Type Code',
    'Company Type',
    'Registration Number',
    'Errors / Notes',
    'Suggested Fix',
  ];

  const rows = results.map((r) => {
    const errorsOrNotes = r.isValid
      ? r.llpinDetails
        ? r.llpinDetails.note
        : ''
      : r.errors.map((e) => `${e.field}: ${e.message}`).join(' | ');

    return [
      r.lineNumber,
      r.rawInput,
      r.normalized,
      r.kind,
      r.isValid ? 'VALID' : 'INVALID',
      r.autoFormatted ? 'Yes' : 'No',
      r.duplicateOfLine ?? '',
      r.cinDetails ? `${r.cinDetails.listingStatusCode} - ${r.cinDetails.listingStatus}` : '',
      r.cinDetails?.industryCode ?? '',
      r.cinDetails?.stateCode ?? '',
      r.cinDetails?.stateName ?? '',
      r.cinDetails?.rocOffice ?? '',
      r.cinDetails?.incorporationYear ?? '',
      r.cinDetails?.companyTypeCode ?? '',
      r.cinDetails?.companyType ?? '',
      r.cinDetails?.registrationNumber ?? (r.llpinDetails?.sequenceNumber ?? ''),
      errorsOrNotes,
      r.suggestedFix ?? '',
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  // Include UTF-8 BOM so Excel opens Indian state names and symbols cleanly
  return `\uFEFF${headers.map(escapeCsvCell).join(',')}\n${rows.join('\n')}`;
}

export function downloadCsv(results: ValidationResult[], filename?: string): void {
  const csv = buildCsvContent(results);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.setAttribute('download', filename ?? `filesure-cin-llpin-check-${dateStamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
