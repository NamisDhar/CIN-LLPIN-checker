export const MIN_INCORPORATION_YEAR = 1850;
export const CIN_LENGTH = 21;
export const LLPIN_LENGTH = 8; // e.g., AAA-1234

export const LISTING_STATUS_MAP: Record<string, string> = {
  L: 'Listed on stock exchange',
  U: 'Unlisted',
};

export const STATE_CODE_MAP: Record<string, string> = {
  AN: 'Andaman & Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CG: 'Chhattisgarh',
  CH: 'Chandigarh',
  CT: 'Chhattisgarh',
  DD: 'Daman & Diu',
  DL: 'Delhi',
  DN: 'Dadra & Nagar Haveli',
  GA: 'Goa',
  GJ: 'Gujarat',
  HP: 'Himachal Pradesh',
  HR: 'Haryana',
  JH: 'Jharkhand',
  JK: 'Jammu & Kashmir',
  KA: 'Karnataka',
  KL: 'Kerala',
  LA: 'Ladakh',
  LD: 'Lakshadweep',
  MH: 'Maharashtra',
  ML: 'Meghalaya',
  MN: 'Manipur',
  MP: 'Madhya Pradesh',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OR: 'Odisha',
  PB: 'Punjab',
  PY: 'Puducherry',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TG: 'Telangana',
  TN: 'Tamil Nadu',
  TR: 'Tripura',
  TS: 'Telangana',
  UK: 'Uttarakhand',
  UP: 'Uttar Pradesh',
  UT: 'Uttarakhand',
  WB: 'West Bengal',
};

/** Official MCA21 Registrar of Companies (RoC) office mapping per state/UT code. */
export const ROC_JURISDICTION_MAP: Record<string, string> = {
  AN: 'RoC Chennai',
  AP: 'RoC Vijayawada',
  AR: 'RoC Shillong (NE)',
  AS: 'RoC Shillong (NE)',
  BR: 'RoC Patna',
  CG: 'RoC Bilaspur',
  CH: 'RoC Chandigarh',
  CT: 'RoC Bilaspur',
  DD: 'RoC Panaji / Ahmedabad',
  DL: 'RoC Delhi-I / Delhi-II',
  DN: 'RoC Ahmedabad',
  GA: 'RoC Panaji',
  GJ: 'RoC Ahmedabad',
  HP: 'RoC Shimla',
  HR: 'RoC Haryana (Chandigarh)',
  JH: 'RoC Ranchi',
  JK: 'RoC Jammu',
  KA: 'RoC Bengaluru',
  KL: 'RoC Kochi (Ernakulam)',
  LA: 'RoC Jammu',
  LD: 'RoC Kochi (Ernakulam)',
  MH: 'RoC Mumbai-I / II, Pune, Nagpur',
  ML: 'RoC Shillong (NE)',
  MN: 'RoC Shillong (NE)',
  MP: 'RoC Gwalior',
  MZ: 'RoC Shillong (NE)',
  NL: 'RoC Shillong (NE)',
  OR: 'RoC Cuttack',
  PB: 'RoC Chandigarh',
  PY: 'RoC Chennai',
  RJ: 'RoC Jaipur',
  SK: 'RoC Kolkata-I / Gangtok',
  TG: 'RoC Hyderabad',
  TN: 'RoC Chennai / Coimbatore',
  TR: 'RoC Shillong (NE)',
  TS: 'RoC Hyderabad',
  UK: 'RoC Dehradun',
  UP: 'RoC Kanpur / Noida',
  UT: 'RoC Dehradun',
  WB: 'RoC Kolkata-I / Kolkata-II',
};

export const ALTERNATE_STATE_NOTE_MAP: Record<string, string> = {
  TS: 'Alternate code for Telangana (MCA also uses TG)',
  CG: 'Alternate code for Chhattisgarh (MCA also uses CT)',
  UK: 'Alternate code for Uttarakhand (MCA also uses UT)',
};

export const MCA_MASTER_DATA_URL =
  'https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html';

export const COMPANY_TYPE_MAP: Record<string, string> = {
  PTC: 'Private Limited Company',
  PLC: 'Public Limited Company',
  OPC: 'One Person Company',
  GOI: 'Government of India Company',
  SGC: 'State Government Company',
  FTC: 'Foreign Subsidiary Company (Private)',
  NPL: 'Not-for-Profit / Section 8 Company',
  ULT: 'Unlimited Company',
  FLC: 'Financial Lease Company (Public)',
  GAP: 'General Association Public',
  GAT: 'General Association Private',
  ULL: 'Public Limited with Unlimited Liability',
  UPL: 'Private Limited with Unlimited Liability',
};

export const LLPIN_MASTER_DATA_NOTE =
  'LLPINs do not encode listing status, state, year of incorporation, or company type — only the Ministry of Corporate Affairs (MCA) master data holds those details for LLPs.';

export type EntityKind = 'CIN' | 'LLPIN' | 'UNKNOWN';

export interface CodeSegment {
  key: string;
  label: string;
  value: string;
  range?: string;
  status: 'valid' | 'invalid' | 'missing' | 'neutral';
  decoded?: string;
  error?: string;
}

export interface CinDetails {
  listingStatusCode: string;
  listingStatus: string;
  industryCode: string;
  stateCode: string;
  stateName: string;
  rocOffice: string;
  stateNote?: string;
  incorporationYear: number;
  companyTypeCode: string;
  companyType: string;
  registrationNumber: string;
}

export interface LlpinDetails {
  prefix: string;
  sequenceNumber: string;
  note: string;
}

export interface ValidationIssue {
  field: string;
  message: string;
  hint?: string;
}

export interface ValidationResult {
  id: string;
  lineNumber: number;
  rawInput: string;
  normalized: string;
  kind: EntityKind;
  isValid: boolean;
  autoFormatted: boolean;
  suggestedFix?: string;
  segments: CodeSegment[];
  errors: ValidationIssue[];
  cinDetails?: CinDetails;
  llpinDetails?: LlpinDetails;
  duplicateOfLine?: number;
}

export interface ValidateOptions {
  /** Automatically insert the missing hyphen for 7-char LLPINs (e.g., AAA1234 -> AAA-1234). Defaults to false (strict). */
  autoFormatLlpin?: boolean;
  /** Override current year for deterministic testing. */
  currentYear?: number;
}

export interface BatchSummary {
  total: number;
  valid: number;
  invalid: number;
  cinCount: number;
  llpinCount: number;
  unknownCount: number;
  duplicateCount: number;
}

const ONLY_DIGITS_RE = /^[0-9]+$/;
const ONLY_LETTERS_RE = /^[A-Z]+$/;
const LLPIN_NO_HYPHEN_RE = /^([A-Z]{3})([0-9]{4})$/;
const LLPIN_HYPHEN_LIKE_RE = /^([A-Z0-9]{3})([^A-Z0-9])([A-Z0-9]{4})$/;
const CIN_LIKELY_RE = /^[A-Z][0-9A-Z]{20}$/;

function buildLookalikeHint(value: string): string | undefined {
  const hints: string[] = [];
  if (value.includes('O')) hints.push("'O' may be digit '0'");
  if (value.includes('I') || value.includes('L')) {
    if (value.includes('I')) hints.push("'I' may be digit '1'");
    if (value.includes('L')) hints.push("'L' may be digit '1'");
  }
  if (hints.length === 0) return undefined;
  return `Check for lookalike characters: ${hints.join(', ')}.`;
}

function validateCin(
  normalized: string,
  currentYear: number,
): Pick<ValidationResult, 'kind' | 'isValid' | 'segments' | 'errors' | 'cinDetails'> {
  const errors: ValidationIssue[] = [];

  const listingChar = normalized.slice(0, 1);
  const industryCode = normalized.slice(1, 6);
  const stateCode = normalized.slice(6, 8);
  const yearStr = normalized.slice(8, 12);
  const typeCode = normalized.slice(12, 15);
  const regNo = normalized.slice(15, 21);

  // 1. Listing Status (char 1)
  const listingDecoded = LISTING_STATUS_MAP[listingChar];
  let listingError: string | undefined;
  if (!listingDecoded) {
    listingError = `First character '${listingChar}' is invalid (expected 'L' for Listed or 'U' for Unlisted)`;
    errors.push({ field: 'Listing Status', message: listingError });
  }

  // 2. Industry / NIC Code (chars 2-6)
  let industryError: string | undefined;
  if (!ONLY_DIGITS_RE.test(industryCode)) {
    industryError = `Industry code '${industryCode}' must contain only digits (characters 2–6)`;
    errors.push({
      field: 'Industry Code',
      message: industryError,
      hint: buildLookalikeHint(industryCode),
    });
  }

  // 3. State / ROC Code (chars 7-8)
  const stateDecoded = STATE_CODE_MAP[stateCode];
  let stateError: string | undefined;
  if (!ONLY_LETTERS_RE.test(stateCode)) {
    stateError = `State code '${stateCode}' must be 2 uppercase letters (characters 7–8)`;
    errors.push({ field: 'State Code', message: stateError });
  } else if (!stateDecoded) {
    stateError = `State code '${stateCode}' is not a recognized Indian ROC state code`;
    errors.push({ field: 'State Code', message: stateError });
  }

  // 4. Year of Incorporation (chars 9-12)
  let yearError: string | undefined;
  let parsedYear: number | undefined;
  if (!ONLY_DIGITS_RE.test(yearStr)) {
    yearError = `Incorporation year '${yearStr}' must contain only 4 digits (characters 9–12)`;
    errors.push({
      field: 'Year',
      message: yearError,
      hint: buildLookalikeHint(yearStr),
    });
  } else {
    parsedYear = Number(yearStr);
    if (parsedYear > currentYear) {
      yearError = `Incorporation year '${yearStr}' cannot be in the future (max ${currentYear})`;
      errors.push({ field: 'Year', message: yearError });
    } else if (parsedYear < MIN_INCORPORATION_YEAR) {
      yearError = `Incorporation year '${yearStr}' is earlier than ${MIN_INCORPORATION_YEAR} (valid range: ${MIN_INCORPORATION_YEAR}–${currentYear})`;
      errors.push({ field: 'Year', message: yearError });
    }
  }

  // 5. Company Type / Ownership (chars 13-15)
  const typeDecoded = COMPANY_TYPE_MAP[typeCode];
  let typeError: string | undefined;
  if (!ONLY_LETTERS_RE.test(typeCode)) {
    typeError = `Company type code '${typeCode}' must be 3 uppercase letters (characters 13–15)`;
    errors.push({ field: 'Company Type', message: typeError });
  } else if (!typeDecoded) {
    typeError = `Unrecognized company type code: ${typeCode}`;
    errors.push({
      field: 'Company Type',
      message: typeError,
      hint: 'Expected a standard MCA code such as PTC, PLC, OPC, GOI, SGC, FTC, NPL, ULT, FLC, GAP, GAT, ULL, or UPL.',
    });
  }

  // 6. Registration Number (chars 16-21)
  let regError: string | undefined;
  if (!ONLY_DIGITS_RE.test(regNo)) {
    regError = `Registration number '${regNo}' must contain only 6 digits (characters 16–21)`;
    errors.push({
      field: 'Registration No',
      message: regError,
      hint: buildLookalikeHint(regNo),
    });
  }

  const segments: CodeSegment[] = [
    {
      key: 'listing',
      label: 'Listing',
      value: listingChar,
      range: '1',
      status: listingError ? 'invalid' : 'valid',
      decoded: listingDecoded,
      error: listingError,
    },
    {
      key: 'industry',
      label: 'Industry',
      value: industryCode,
      range: '2–6',
      status: industryError ? 'invalid' : 'valid',
      decoded: industryError ? undefined : `NIC ${industryCode}`,
      error: industryError,
    },
    {
      key: 'state',
      label: 'State',
      value: stateCode,
      range: '7–8',
      status: stateError ? 'invalid' : 'valid',
      decoded: stateDecoded,
      error: stateError,
    },
    {
      key: 'year',
      label: 'Year',
      value: yearStr,
      range: '9–12',
      status: yearError ? 'invalid' : 'valid',
      decoded: yearError ? undefined : `Inc. ${yearStr}`,
      error: yearError,
    },
    {
      key: 'type',
      label: 'Type',
      value: typeCode,
      range: '13–15',
      status: typeError ? 'invalid' : 'valid',
      decoded: typeDecoded,
      error: typeError,
    },
    {
      key: 'regNo',
      label: 'Reg No',
      value: regNo,
      range: '16–21',
      status: regError ? 'invalid' : 'valid',
      decoded: regError ? undefined : `No. ${regNo}`,
      error: regError,
    },
  ];

  const isValid = errors.length === 0;

  return {
    kind: 'CIN',
    isValid,
    segments,
    errors,
    cinDetails:
      isValid && listingDecoded && stateDecoded && parsedYear !== undefined && typeDecoded
        ? {
            listingStatusCode: listingChar,
            listingStatus: listingDecoded,
            industryCode,
            stateCode,
            stateName: stateDecoded,
            rocOffice: ROC_JURISDICTION_MAP[stateCode] ?? 'Verify on MCA21',
            stateNote: ALTERNATE_STATE_NOTE_MAP[stateCode],
            incorporationYear: parsedYear,
            companyTypeCode: typeCode,
            companyType: typeDecoded,
            registrationNumber: regNo,
          }
        : undefined,
  };
}

function validateLlpinWithSeparator(
  normalized: string,
  autoFormatted: boolean,
): Pick<ValidationResult, 'kind' | 'isValid' | 'autoFormatted' | 'suggestedFix' | 'segments' | 'errors' | 'llpinDetails'> {
  const errors: ValidationIssue[] = [];
  const prefix = normalized.slice(0, 3);
  const sep = normalized.slice(3, 4);
  const seq = normalized.slice(4, 8);

  let prefixError: string | undefined;
  if (!ONLY_LETTERS_RE.test(prefix)) {
    prefixError = `LLPIN prefix '${prefix}' must contain only 3 uppercase letters (characters 1–3)`;
    errors.push({ field: 'Prefix', message: prefixError });
  }

  let sepError: string | undefined;
  if (sep !== '-') {
    sepError = `Invalid separator '${sep}' at position 4 (expected a hyphen '-', e.g., ${prefix}-${seq})`;
    errors.push({ field: 'Separator', message: sepError });
  }

  let seqError: string | undefined;
  if (!ONLY_DIGITS_RE.test(seq)) {
    seqError = `LLPIN number '${seq}' must contain only 4 digits (characters 5–8)`;
    errors.push({
      field: 'Number',
      message: seqError,
      hint: buildLookalikeHint(seq),
    });
  }

  const segments: CodeSegment[] = [
    {
      key: 'prefix',
      label: 'Prefix',
      value: prefix,
      range: '1–3',
      status: prefixError ? 'invalid' : 'valid',
      decoded: prefixError ? undefined : 'Alphabetic Series',
      error: prefixError,
    },
    {
      key: 'separator',
      label: 'Hyphen',
      value: sep,
      range: '4',
      status: sepError ? 'invalid' : 'valid',
      decoded: sepError ? undefined : 'Separator',
      error: sepError,
    },
    {
      key: 'sequence',
      label: 'Number',
      value: seq,
      range: '5–8',
      status: seqError ? 'invalid' : 'valid',
      decoded: seqError ? undefined : `Seq. ${seq}`,
      error: seqError,
    },
  ];

  const isValid = errors.length === 0;
  const suggestedFix =
    !isValid && sep !== '-' && ONLY_LETTERS_RE.test(prefix) && ONLY_DIGITS_RE.test(seq)
      ? `${prefix}-${seq}`
      : undefined;

  return {
    kind: 'LLPIN',
    isValid,
    autoFormatted,
    suggestedFix,
    segments,
    errors,
    llpinDetails: isValid
      ? {
          prefix,
          sequenceNumber: seq,
          note: LLPIN_MASTER_DATA_NOTE,
        }
      : undefined,
  };
}

export function validateIdentifier(
  rawInput: string,
  lineNumber = 1,
  options: ValidateOptions = {},
): ValidationResult {
  const autoFormatLlpin = options.autoFormatLlpin ?? false;
  const currentYear = options.currentYear ?? new Date().getFullYear();

  const trimmed = rawInput.trim();
  const upper = trimmed.toUpperCase();
  const id = `line-${lineNumber}-${upper}`;

  // Case 1: 7-character LLPIN missing hyphen (e.g., AAA1234)
  const missingHyphenMatch = upper.match(LLPIN_NO_HYPHEN_RE);
  if (missingHyphenMatch) {
    const formatted = `${missingHyphenMatch[1]}-${missingHyphenMatch[2]}`;
    if (autoFormatLlpin) {
      return {
        id,
        lineNumber,
        rawInput: trimmed,
        normalized: formatted,
        ...validateLlpinWithSeparator(formatted, true),
      };
    }

    const message = `LLPIN requires a hyphen after the first 3 letters, e.g., ${formatted}`;
    return {
      id,
      lineNumber,
      rawInput: trimmed,
      normalized: upper,
      kind: 'LLPIN',
      isValid: false,
      autoFormatted: false,
      suggestedFix: formatted,
      segments: [
        {
          key: 'prefix',
          label: 'Prefix',
          value: missingHyphenMatch[1],
          range: '1–3',
          status: 'valid',
          decoded: 'Alphabetic Series',
        },
        {
          key: 'separator',
          label: 'Missing',
          value: '∅',
          range: '4',
          status: 'missing',
          error: 'Missing hyphen (-)',
        },
        {
          key: 'sequence',
          label: 'Number',
          value: missingHyphenMatch[2],
          range: '4–7',
          status: 'valid',
          decoded: `Seq. ${missingHyphenMatch[2]}`,
        },
      ],
      errors: [
        {
          field: 'Format',
          message,
          hint: 'Standard MCA LLPIN format is 3 uppercase letters, a hyphen, and 4 digits (AAA-1234).',
        },
      ],
    };
  }

  // Case 2: 21-character string -> validate as CIN
  if (upper.length === CIN_LENGTH) {
    // Check for unexpected internal whitespace or special characters
    if (/\s/.test(upper)) {
      const compact = upper.replace(/\s+/g, '');
      return {
        id,
        lineNumber,
        rawInput: trimmed,
        normalized: upper,
        kind: 'CIN',
        isValid: false,
        autoFormatted: false,
        suggestedFix: compact.length === CIN_LENGTH ? compact : undefined,
        segments: [
          {
            key: 'raw',
            label: 'Input',
            value: upper,
            status: 'invalid',
            error: 'Contains internal spaces',
          },
        ],
        errors: [
          {
            field: 'Format',
            message: 'Identifier contains internal spaces. Remove spaces and ensure it is 21 characters for a CIN or 8 characters for an LLPIN.',
          },
        ],
      };
    }

    return {
      id,
      lineNumber,
      rawInput: trimmed,
      normalized: upper,
      autoFormatted: false,
      ...validateCin(upper, currentYear),
    };
  }

  // Case 3: 8-character string -> validate as LLPIN (strict if separator-like or alphanumeric pattern)
  if (upper.length === LLPIN_LENGTH) {
    if (upper.includes('-') || LLPIN_HYPHEN_LIKE_RE.test(upper)) {
      return {
        id,
        lineNumber,
        rawInput: trimmed,
        normalized: upper,
        ...validateLlpinWithSeparator(upper, false),
      };
    }

    return {
      id,
      lineNumber,
      rawInput: trimmed,
      normalized: upper,
      kind: 'LLPIN',
      isValid: false,
      autoFormatted: false,
      segments: [
        {
          key: 'raw',
          label: '8 chars',
          value: upper,
          status: 'invalid',
          error: 'Expected format AAA-1234',
        },
      ],
      errors: [
        {
          field: 'Format',
          message: `Length is 8 characters, but '${upper}' does not match LLPIN format (AAA-1234)`,
          hint: 'Use 3 uppercase letters, a hyphen (-), and 4 numeric digits.',
        },
      ],
    };
  }

  // Case 4: Unrecognized length
  const errors: ValidationIssue[] = [];
  const compact = upper.replace(/\s+/g, '');
  const hasInternalSpaces = /\s/.test(upper);

  errors.push({
    field: 'Length',
    message: `Length is ${upper.length} ${upper.length === 1 ? 'character' : 'characters'} (expected ${CIN_LENGTH} for CIN or ${LLPIN_LENGTH} for LLPIN)`,
    hint:
      upper.length === 20
        ? 'Missing 1 character for a 21-character CIN — check the 5-digit industry code or 6-digit registration number.'
        : upper.length === 22
          ? 'Contains 1 extra character for a 21-character CIN — check for a stray digit, letter, or hyphen.'
          : hasInternalSpaces
            ? 'Remove spaces inside the identifier and re-check.'
            : 'CIN format: L/U + 5 digits + 2-letter state + 4-digit year + 3-letter type + 6 digits. LLPIN format: AAA-1234.',
  });

  if (hasInternalSpaces) {
    errors.push({
      field: 'Whitespace',
      message: 'Input contains internal spaces between characters',
    });
  }

  // Guess likely kind for filter categorization & UX clarity
  let kind: EntityKind = 'UNKNOWN';
  let suggestedFix: string | undefined;

  if (hasInternalSpaces) {
    if (compact.length === CIN_LENGTH && CIN_LIKELY_RE.test(compact)) {
      suggestedFix = compact;
      kind = 'CIN';
    } else if (compact.length === LLPIN_LENGTH && /^[A-Z]{3}-[0-9]{4}$/.test(compact)) {
      suggestedFix = compact;
      kind = 'LLPIN';
    } else if (LLPIN_NO_HYPHEN_RE.test(compact)) {
      const m = compact.match(LLPIN_NO_HYPHEN_RE);
      if (m) {
        suggestedFix = `${m[1]}-${m[2]}`;
        kind = 'LLPIN';
      }
    }
  } else if (upper.length >= 16 && upper.length <= 24) {
    kind = 'CIN';
  } else if (upper.includes('-') && upper.length <= 12) {
    kind = 'LLPIN';
  }

  const segments: CodeSegment[] = [
    {
      key: 'length',
      label: `${upper.length} chars (expected ${kind === 'LLPIN' ? LLPIN_LENGTH : kind === 'CIN' ? CIN_LENGTH : '21 or 8'})`,
      value: upper,
      status: 'invalid',
      error: `Length ${upper.length}`,
    },
  ];

  return {
    id,
    lineNumber,
    rawInput: trimmed,
    normalized: upper,
    kind,
    isValid: false,
    autoFormatted: false,
    suggestedFix,
    segments,
    errors,
  };
}

export function validateBatch(input: string, options: ValidateOptions = {}): ValidationResult[] {
  const lines = input.split(/\r?\n/);
  const results: ValidationResult[] = [];
  const firstSeen = new Map<string, number>();

  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i];
    if (!raw || raw.trim().length === 0) continue;

    const result = validateIdentifier(raw, i + 1, options);
    const seenLine = firstSeen.get(result.normalized);
    if (seenLine !== undefined) {
      result.duplicateOfLine = seenLine;
    } else {
      firstSeen.set(result.normalized, result.lineNumber);
    }

    results.push(result);
  }

  return results;
}

export function summarizeBatch(results: ValidationResult[]): BatchSummary {
  let valid = 0;
  let invalid = 0;
  let cinCount = 0;
  let llpinCount = 0;
  let unknownCount = 0;
  let duplicateCount = 0;

  for (const r of results) {
    if (r.isValid) valid += 1;
    else invalid += 1;

    if (r.kind === 'CIN') cinCount += 1;
    else if (r.kind === 'LLPIN') llpinCount += 1;
    else unknownCount += 1;

    if (r.duplicateOfLine !== undefined) duplicateCount += 1;
  }

  return {
    total: results.length,
    valid,
    invalid,
    cinCount,
    llpinCount,
    unknownCount,
    duplicateCount,
  };
}

export function formatSingleResultText(result: ValidationResult): string {
  const lines: string[] = [];
  lines.push(`${result.normalized} [${result.kind}] — ${result.isValid ? 'VALID' : 'INVALID'}`);

  if (result.isValid && result.cinDetails) {
    const d = result.cinDetails;
    lines.push(`  Listing Status: ${d.listingStatusCode} (${d.listingStatus})`);
    lines.push(`  Industry Code:  ${d.industryCode}`);
    lines.push(`  State / RoC:    ${d.stateCode} (${d.stateName}) — ${d.rocOffice}`);
    lines.push(`  Inc. Year:      ${d.incorporationYear}`);
    lines.push(`  Company Type:   ${d.companyTypeCode} (${d.companyType})`);
    lines.push(`  Reg. Number:    ${d.registrationNumber}`);
  } else if (result.isValid && result.llpinDetails) {
    lines.push(`  Prefix:         ${result.llpinDetails.prefix}`);
    lines.push(`  Sequence No:    ${result.llpinDetails.sequenceNumber}`);
    lines.push(`  Note:           ${result.llpinDetails.note}`);
  } else {
    for (const err of result.errors) {
      lines.push(`  - ${err.field}: ${err.message}`);
    }
    if (result.suggestedFix) {
      lines.push(`  Suggested Fix:  ${result.suggestedFix}`);
    }
  }

  return lines.join('\n');
}

/** Generates a concise WhatsApp/email-ready summary formatted with Indian date (DD/MM/YYYY). */
export function formatBatchSummaryForSharing(results: ValidationResult[]): string {
  const summary = summarizeBatch(results);
  const dateStr = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date());

  const lines: string[] = [
    `*FileSure — CIN & LLPIN Check Summary* (${dateStr}, IST)`,
    `Total: ${summary.total} | Valid: ${summary.valid} | Invalid: ${summary.invalid} | Companies: ${summary.cinCount} | LLPs: ${summary.llpinCount}`,
  ];

  if (summary.duplicateCount > 0) {
    lines.push(`Duplicates flagged: ${summary.duplicateCount}`);
  }

  const invalidItems = results.filter((r) => !r.isValid);
  if (invalidItems.length > 0) {
    lines.push('');
    lines.push('*Issues Requiring Attention:*');
    for (const item of invalidItems.slice(0, 15)) {
      const reason = item.errors.map((e) => e.message).join('; ');
      lines.push(`• Line ${item.lineNumber}: ${item.normalized} — ${reason}`);
    }
    if (invalidItems.length > 15) {
      lines.push(`• …and ${invalidItems.length - 15} more (export CSV for full list).`);
    }
  }

  lines.push('');
  lines.push('Verify live status on MCA21: ' + MCA_MASTER_DATA_URL);
  return lines.join('\n');
}
