# FileSure — CIN & LLPIN Checker

A fast, client-side **CIN (Corporate Identity Number)** and **LLPIN (Limited Liability Partnership Identification Number)** structural validator and decoder built for Indian Chartered Accountants (CAs), corporate lawyers, and compliance teams.

Designed for **filesure.in**, every check runs 100% locally in the browser — **zero identifiers leave the user's device**.

## Features

- **Instant Batch Validation:** Paste one or hundreds of CINs/LLPINs (one per line). Automatically trims whitespace, ignores blank lines, uppercases inputs, and detects duplicate entries across the batch.
- **Character-by-Character Visual Breakdown:** Highlights every segment of a CIN (`Listing` | `Industry` | `State` | `Year` | `Type` | `Reg No`) or LLPIN (`Prefix` | `Hyphen` | `Number`), pinpointing invalid or missing segments in crimson.
- **Actionable Error Reporting:** Reports exact length mismatches, invalid listing status characters, non-digit NIC/year/registration segments (with lookalike character hints for `O`→`0` and `I`/`L`→`1`), unrecognized ROC state codes, out-of-range incorporation years, unknown MCA company type codes, and missing LLPIN hyphens.
- **Strict LLPIN Mode + Optional Auto-Format:** Strictly flags missing hyphens (e.g., `AAA1234`) by default with a one-click fix action. Includes an optional **Auto-format LLPIN hyphens** toggle.
- **High-Volume Workflow Ready:** Summary metric cards (Total Checked, Valid, Invalid, Companies vs LLPs), interactive filter tabs (`All`, `Valid`, `Invalid`, `Company`, `LLP`), live search, **Cards / Table** view toggle, smooth pagination for 100+/500+ line pastes, one-click single/batch copy, and **Export to CSV** (with UTF-8 BOM for clean Excel compatibility).
- **Quick Samples & Reference Guide:** Built-in *Load Mixed Examples*, *Load Errors Demo*, and *120-Line Batch* buttons plus an expandable MCA21 format reference covering all 13 company types, 40 Indian state/UT codes with RoC jurisdiction offices, and common entity clarifications (Proprietorship/HUF, Partnership Firm, Trust/Society vs Section 8).
- **Made for India:** English / **हिन्दी** language switcher, **RoC jurisdiction mapping** (including alternate state code notes for `TS`/`CG`/`UK`), **Share Summary** formatted for WhatsApp/email with IST `DD/MM/YYYY` dates, and direct links to the official **MCA21 Master Data portal**.

## Validation Rules

### 1. CIN (21-character alphanumeric code)

Format: `[L/U][5-digit Industry Code][2-letter State Code][4-digit Year][3-letter Company Type][6-digit Registration No]`

Example: `L17110MH1973PLC019786`

| Position | Segment | Rule |
| --- | --- | --- |
| `1` | Listing Status | `L` (Listed on stock exchange) or `U` (Unlisted) |
| `2–6` | Industry / NIC Code | Exactly 5 numeric digits (`00000`–`99999`) |
| `7–8` | State / ROC Code | Valid 2-letter Indian state/UT code (e.g., `MH`, `DL`, `KA`, `TN`, `GJ`, `TG`/`TS`, `CT`/`CG`, `UT`/`UK`, etc.) |
| `9–12` | Year of Incorporation | 4-digit year between `1850` and the current year (`2026`) |
| `13–15` | Company Type | Recognized MCA code: `PTC`, `PLC`, `OPC`, `GOI`, `SGC`, `FTC`, `NPL`, `ULT`, `FLC`, `GAP`, `GAT`, `ULL`, `UPL` (unknown codes are flagged) |
| `16–21` | Registration Number | Exactly 6 numeric digits |

### 2. LLPIN (8-character hyphenated code)

Format: `[3 uppercase letters]-[4 numeric digits]` (e.g., `AAA-1234`, `AAB-5678`)

- A hyphen (`-`) after the first 3 uppercase letters is strictly required by default.
- **Important:** LLPINs do not encode listing status, state, year of incorporation, or company type — only the Ministry of Corporate Affairs (MCA) master data holds those details for LLPs.

> **Disclaimer:** This utility performs structural syntax validation only. Always confirm live legal status, entity name, and compliance filings on the official MCA21 portal.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Lucide React** icons
- **Vitest** for unit testing

## Local Setup

```bash
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Vite dev server |
| `npm run build` | Type-check (`tsc --noEmit`) and build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run Vitest unit tests for `src/utils/validator.ts` |

## Project Structure

```text
src/
├── components/
│   ├── EmptyState.tsx       # Format guide cards & one-click sample triggers
│   ├── FormatReference.tsx  # MCA CIN anatomy, company types & state/UT table
│   ├── Header.tsx           # FileSure header bar with client-side privacy badge
│   ├── ResultCard.tsx       # Detailed decoded/error card with segment strip
│   ├── ResultTable.tsx      # Compact sortable/scannable table for large batches
│   ├── SegmentStrip.tsx     # Character-by-character visual chip strip
│   └── SummaryMetrics.tsx   # Top metric cards (Total, Valid, Invalid, CIN/LLP)
├── utils/
│   ├── csv.ts               # UTF-8 BOM CSV builder & browser download helper
│   ├── samples.ts           # Mixed, Error Demo, and 120-line batch samples
│   ├── validator.ts         # Core CIN/LLPIN parser, dictionaries & formatters
│   └── validator.test.ts    # Unit tests covering all validation rules & edge cases
├── App.tsx                  # Main SPA state, filtering, search, pagination & export
├── index.css                # Tailwind v4 theme tokens & typography utilities
└── main.tsx                 # React entry point
```

## Deployment

Since this is a pure static single-page application, deploy directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** with:
- **Build command:** `npm run build`
- **Output directory:** `dist`
