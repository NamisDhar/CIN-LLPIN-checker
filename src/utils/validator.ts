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
    listingError = `Starts with '${listingChar}' — a CIN must start with 'L' (Listed) or 'U' (Unlisted).`;
    errors.push({
      field: 'Listing',
      message: listingError,
      hint: "Change the first letter to 'L' if the company is listed on a stock exchange, or 'U' if unlisted.",
    });
  }

  // 2. Industry / NIC Code (chars 2-6)
  let industryError: string | undefined;
  if (!ONLY_DIGITS_RE.test(industryCode)) {
    industryError = `Industry code '${industryCode}' should only contain numbers (positions 2–6).`;
    errors.push({
      field: 'Industry',
      message: industryError,
      hint:
        buildLookalikeHint(industryCode) ??
        'Replace any letters or symbols in positions 2–6 with the 5-digit NIC code.',
    });
  }

  // 3. State / ROC Code (chars 7-8)
  const stateDecoded = STATE_CODE_MAP[stateCode];
  let stateError: string | undefined;
  if (!ONLY_LETTERS_RE.test(stateCode)) {
    stateError = `State code '${stateCode}' should be 2 letters (positions 7–8).`;
    errors.push({
      field: 'State',
      message: stateError,
      hint: 'Use a valid 2-letter Indian state code such as MH, DL, KA, TN, or GJ.',
    });
  } else if (!stateDecoded) {
    stateError = `'${stateCode}' is not a recognized Indian state code (positions 7–8).`;
    errors.push({
      field: 'State',
      message: stateError,
      hint: `Replace '${stateCode}' with a valid 2-letter Indian state code such as MH, DL, KA, TN, or GJ.`,
    });
  }

  // 4. Year of Incorporation (chars 9-12)
  let yearError: string | undefined;
  let parsedYear: number | undefined;
  if (!ONLY_DIGITS_RE.test(yearStr)) {
    yearError = `Year '${yearStr}' should be 4 numbers (positions 9–12).`;
    errors.push({
      field: 'Year',
      message: yearError,
      hint:
        buildLookalikeHint(yearStr) ??
        `Enter the 4-digit year the company was incorporated (between ${MIN_INCORPORATION_YEAR} and ${currentYear}).`,
    });
  } else {
    parsedYear = Number(yearStr);
    if (parsedYear > currentYear) {
      yearError = `Year '${yearStr}' cannot be in the future — it must be ${currentYear} or earlier.`;
      errors.push({
        field: 'Year',
        message: yearError,
        hint: `Check positions 9–12 and enter a year between ${MIN_INCORPORATION_YEAR} and ${currentYear}.`,
      });
    } else if (parsedYear < MIN_INCORPORATION_YEAR) {
      yearError = `Year '${yearStr}' is too early — Indian company records start from ${MIN_INCORPORATION_YEAR}.`;
      errors.push({
        field: 'Year',
        message: yearError,
        hint: `Check positions 9–12 and enter a year between ${MIN_INCORPORATION_YEAR} and ${currentYear}.`,
      });
    }
  }

  // 5. Company Type / Ownership (chars 13-15)
  const typeDecoded = COMPANY_TYPE_MAP[typeCode];
  let typeError: string | undefined;
  if (!ONLY_LETTERS_RE.test(typeCode)) {
    typeError = `Company type '${typeCode}' should be 3 letters (positions 13–15).`;
    errors.push({
      field: 'Type',
      message: typeError,
      hint: 'Use a valid 3-letter MCA code such as PTC, PLC, OPC, NPL, GOI, or FTC.',
    });
  } else if (!typeDecoded) {
    typeError = `Unrecognized company type code: ${typeCode}`;
    errors.push({
      field: 'Type',
      message: typeError,
      hint: `Replace '${typeCode}' with a valid MCA code such as PTC, PLC, OPC, GOI, SGC, FTC, or NPL.`,
    });
  }

  // 6. Registration Number (chars 16-21)
  let regError: string | undefined;
  if (!ONLY_DIGITS_RE.test(regNo)) {
    regError = `Registration number '${regNo}' should only contain 6 numbers (positions 16–21).`;
    errors.push({
      field: 'Reg No',
      message: regError,
      hint:
        buildLookalikeHint(regNo) ??
        'Replace any letters or symbols in the last 6 digits with numbers (0–9).',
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
    prefixError = `The first 3 characters '${prefix}' should only be letters (A–Z).`;
    errors.push({
      field: 'Prefix',
      message: prefixError,
      hint: 'Replace any numbers or symbols in the first 3 positions with letters.',
    });
  }

  let sepError: string | undefined;
  if (sep !== '-') {
    sepError = `Wrong symbol '${sep}' after '${prefix}' — an LLPIN needs a hyphen '-' here (like ${prefix}-${seq}).`;
    errors.push({
      field: 'Hyphen',
      message: sepError,
      hint: `Change '${sep}' to a hyphen '-' so it reads ${prefix}-${seq}.`,
    });
  }

  let seqError: string | undefined;
  if (!ONLY_DIGITS_RE.test(seq)) {
    seqError = `The last 4 characters '${seq}' should only be numbers (0–9).`;
    errors.push({
      field: 'Number',
      message: seqError,
      hint:
        buildLookalikeHint(seq) ??
        'Replace any letters or symbols in the last 4 positions with numbers.',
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

    const message = `Missing hyphen: write this LLPIN as ${formatted} (add '-' after the first 3 letters).`;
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
          decoded: '3 Letters',
        },
        {
          key: 'separator',
          label: 'Missing',
          value: '-',
          range: '4',
          status: 'missing',
          error: 'Add a hyphen (-) here',
        },
        {
          key: 'sequence',
          label: 'Number',
          value: missingHyphenMatch[2],
          range: '4–7',
          status: 'valid',
          decoded: `4 Digits`,
        },
      ],
      errors: [
        {
          field: 'Hyphen',
          message,
          hint: 'Click the Fix button above or turn on Auto-format LLPIN hyphens below the input box.',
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

  const len = upper.length;
  let lengthMessage: string;
  let lengthHint: string;

  if (len === 20) {
    lengthMessage = 'Too short: 20 characters entered, a CIN must be 21.';
    lengthHint = 'Check if one digit is missing from the industry code or registration number.';
  } else if (len === 22) {
    lengthMessage = 'Too long: 22 characters entered, a CIN must be 21.';
    lengthHint = 'Remove one extra digit, letter, or stray hyphen.';
  } else if (len < LLPIN_LENGTH) {
    lengthMessage = `Too short: ${len} ${len === 1 ? 'character' : 'characters'} entered — an LLPIN must be 8 (like AAA-1234) and a CIN must be 21.`;
    lengthHint = 'Paste the full 8-character LLPIN or 21-character CIN from your certificate.';
  } else if (len > LLPIN_LENGTH && len < CIN_LENGTH) {
    lengthMessage = `Wrong length: ${len} characters entered — an LLPIN must be 8 (like AAA-1234) and a CIN must be 21.`;
    lengthHint = hasInternalSpaces
      ? 'Remove the extra spaces inside this number and try again.'
      : 'Check for missing or extra characters before re-checking.';
  } else {
    lengthMessage = `Too long: ${len} characters entered — a CIN must be 21 and an LLPIN must be 8.`;
    lengthHint = hasInternalSpaces
      ? 'Remove the extra spaces inside this number and try again.'
      : 'Make sure only one code is pasted on each line.';
  }

  errors.push({
    field: 'Length',
    message: lengthMessage,
    hint: lengthHint,
  });

  if (hasInternalSpaces) {
    errors.push({
      field: 'Spaces',
      message: 'Extra spaces found inside this number — remove spaces so it reads as one code.',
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
