export type Language = 'en' | 'hi';

export interface Translations {
  brandSubtitle: string;
  clientSideBadge: string;
  formatGuide: string;
  heroTitle: string;
  heroSubtitle: string;
  indiaTag: string;
  mobilePrivacy: string;
  inputLabel: string;
  entrySingular: string;
  entryPlural: string;
  validating: string;
  loadMixed: string;
  loadErrors: string;
  loadBatch: string;
  clear: string;
  autoFormatLabel: string;
  autoFormatHint: string;
  desktopPrivacy: string;
  totalChecked: string;
  passedFormatChecks: string;
  valid: string;
  invalid: string;
  structurallyCompliant: string;
  noFormattingErrors: string;
  needsAttention: string;
  companiesVsLlps: string;
  unrecognizedLength: string;
  filterAll: string;
  filterValid: string;
  filterInvalid: string;
  filterCompany: string;
  filterLlp: string;
  searchPlaceholder: string;
  cardsView: string;
  tableView: string;
  copyValid: string;
  copySummary: string;
  copied: string;
  exportCsv: string;
  noMatchesTitle: string;
  noMatchesBody: string;
  resetFilters: string;
  emptyTitle: string;
  emptySubtitle: string;
  cinAnatomyTitle: string;
  llpinAnatomyTitle: string;
  cinSummaryLine: string;
  llpinSummaryLine: string;
  mcaNotePrefix: string;
  verifyOnMca: string;
  validLabel: string;
  invalidLabel: string;
  invalidFormatLabel: string;
  copy: string;
  listingStatus: string;
  companyType: string;
  stateAndRoc: string;
  incorporationYear: string;
  industryNic: string;
  registrationNo: string;
  issuesSingular: string;
  issuesPlural: string;
  fixToPrefix: string;
  duplicateOf: string;
  autoFormattedFrom: string;
  refTitle: string;
  refSubtitle: string;
  viewAllStates: string;
  hideAllStates: string;
  entityClarificationsTitle: string;
  footerLeft: string;
  footerRightPrefix: string;
  footerMcaLink: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandSubtitle: 'MCA21 Utilities · India',
    clientSideBadge: '100% Client-Side',
    formatGuide: 'Format Guide',
    heroTitle: 'CIN & LLPIN Checker',
    heroSubtitle:
      'Instantly validate format compliance, identify RoC jurisdiction, and decode MCA21 identifiers — built for Indian CAs, CS, lawyers, and MSMEs.',
    indiaTag: 'Companies Act, 2013 & LLP Act, 2008',
    mobilePrivacy: 'Processed locally — zero data leaves your browser',
    inputLabel: 'Paste CINs or LLPINs (one per line)',
    entrySingular: 'entry',
    entryPlural: 'entries',
    validating: 'Validating…',
    loadMixed: 'Load Mixed Examples',
    loadErrors: 'Load Errors Demo',
    loadBatch: '120-Line Batch',
    clear: 'Clear',
    autoFormatLabel: 'Auto-format LLPIN hyphens',
    autoFormatHint: '(e.g., AAA1234 → AAA-1234)',
    desktopPrivacy: 'Zero data leaves your browser · Auto-trims & uppercases',
    totalChecked: 'Total Checked',
    passedFormatChecks: 'passed format checks',
    valid: 'Valid',
    invalid: 'Invalid',
    structurallyCompliant: 'Structurally compliant',
    noFormattingErrors: 'No formatting errors',
    needsAttention: 'Needs attention',
    companiesVsLlps: 'Companies vs LLPs',
    unrecognizedLength: 'unrecognized length',
    filterAll: 'All',
    filterValid: 'Valid',
    filterInvalid: 'Invalid',
    filterCompany: 'Company',
    filterLlp: 'LLP',
    searchPlaceholder: 'Search code, state, RoC, error…',
    cardsView: 'Cards',
    tableView: 'Table',
    copyValid: 'Copy Valid',
    copySummary: 'Share Summary',
    copied: 'Copied',
    exportCsv: 'Export CSV',
    noMatchesTitle: 'No matching entries found',
    noMatchesBody: 'Try clearing your search query or switching to the All filter.',
    resetFilters: 'Reset filters',
    emptyTitle: 'Expected Identifier Formats',
    emptySubtitle:
      'Paste one or more Indian CINs or LLPINs above, or try a sample batch to inspect decoded results immediately.',
    cinAnatomyTitle: 'CIN — 21 Characters',
    llpinAnatomyTitle: 'LLPIN — 8 Characters',
    cinSummaryLine: 'Listed · NIC 17110 · Maharashtra (RoC Mumbai/Pune/Nagpur) · Inc. 1973 · Public Limited Company',
    llpinSummaryLine: 'Hyphen is strictly required after the 3-letter prefix. Entity attributes reside only in MCA21 master data.',
    mcaNotePrefix: 'MCA21 Master Data Note: ',
    verifyOnMca: 'Verify live status on MCA21',
    validLabel: 'Valid',
    invalidLabel: 'Invalid',
    invalidFormatLabel: 'Invalid Format',
    copy: 'Copy',
    listingStatus: 'Listing Status',
    companyType: 'Company Type',
    stateAndRoc: 'State & RoC Jurisdiction',
    incorporationYear: 'Year of Incorporation',
    industryNic: 'Industry / NIC Code',
    registrationNo: 'Registration Number',
    issuesSingular: '1 Validation Issue Found',
    issuesPlural: 'Validation Issues Found',
    fixToPrefix: 'Fix to',
    duplicateOf: 'Duplicate of',
    autoFormattedFrom: 'Auto-formatted from',
    refTitle: 'MCA21 Code Reference Guide',
    refSubtitle: 'Structural rules & RoC office mapping for Indian CINs and LLPINs',
    viewAllStates: 'View all',
    hideAllStates: 'Hide',
    entityClarificationsTitle: 'Not every Indian business has a CIN or LLPIN',
    footerLeft: 'Built for Indian CAs, Company Secretaries & compliance teams.',
    footerRightPrefix: 'Validates format syntax only. Always confirm live entity status on the ',
    footerMcaLink: 'MCA21 Master Data portal',
  },
  hi: {
    brandSubtitle: 'MCA21 टूल्स · भारत',
    clientSideBadge: '100% ब्राउज़र में सुरक्षित',
    formatGuide: 'फ़ॉर्मैट गाइड',
    heroTitle: 'CIN और LLPIN चेकर',
    heroSubtitle:
      'भारतीय CIN और LLPIN नंबरों का तुरंत फ़ॉर्मैट सत्यापन करें, RoC क्षेत्राधिकार जानें और हर खंड को समझें — CA, CS, वकीलों और व्यापारियों के लिए।',
    indiaTag: 'कंपनी अधिनियम, 2013 एवं LLP अधिनियम, 2008',
    mobilePrivacy: 'पूरी तरह लोकल प्रोसेसिंग — कोई डेटा सर्वर पर नहीं जाता',
    inputLabel: 'CIN या LLPIN पेस्ट करें (प्रति पंक्ति एक)',
    entrySingular: 'एंट्री',
    entryPlural: 'एंट्रियाँ',
    validating: 'जाँच हो रही है…',
    loadMixed: 'मिश्रित उदाहरण लोड करें',
    loadErrors: 'त्रुटि डेमो लोड करें',
    loadBatch: '120-लाइन बैच',
    clear: 'साफ़ करें',
    autoFormatLabel: 'LLPIN हाइफ़न ऑटो-फ़ॉर्मैट',
    autoFormatHint: '(जैसे AAA1234 → AAA-1234)',
    desktopPrivacy: 'कोई डेटा ब्राउज़र से बाहर नहीं जाता · स्वतः ट्रिम और अपरकेस',
    totalChecked: 'कुल जाँचे गए',
    passedFormatChecks: 'फ़ॉर्मैट जाँच में सही',
    valid: 'मान्य',
    invalid: 'अमान्य',
    structurallyCompliant: 'संरचनात्मक रूप से सही',
    noFormattingErrors: 'कोई फ़ॉर्मैट त्रुटि नहीं',
    needsAttention: 'सुधार की आवश्यकता',
    companiesVsLlps: 'कंपनियाँ बनाम LLP',
    unrecognizedLength: 'अमान्य लंबाई',
    filterAll: 'सभी',
    filterValid: 'मान्य',
    filterInvalid: 'अमान्य',
    filterCompany: 'कंपनी',
    filterLlp: 'LLP',
    searchPlaceholder: 'कोड, राज्य, RoC, त्रुटि खोजें…',
    cardsView: 'कार्ड',
    tableView: 'तालिका',
    copyValid: 'मान्य कॉपी करें',
    copySummary: 'सारांश शेयर करें',
    copied: 'कॉपी हुआ',
    exportCsv: 'CSV डाउनलोड',
    noMatchesTitle: 'कोई मिलान वाली एंट्री नहीं मिली',
    noMatchesBody: 'कृपया खोज शब्द हटाएँ या "सभी" फ़िल्टर चुनें।',
    resetFilters: 'फ़िल्टर रीसेट करें',
    emptyTitle: 'अपेक्षित कोड फ़ॉर्मैट',
    emptySubtitle:
      'ऊपर एक या अधिक भारतीय CIN या LLPIN पेस्ट करें, या तुरंत परिणाम देखने के लिए उदाहरण बैच लोड करें।',
    cinAnatomyTitle: 'CIN — 21 अक्षर/अंक',
    llpinAnatomyTitle: 'LLPIN — 8 अक्षर/अंक',
    cinSummaryLine: 'लिस्टेड · NIC 17110 · महाराष्ट्र (RoC मुंबई/पुणे/नागपुर) · वर्ष 1973 · पब्लिक लिमिटेड कंपनी',
    llpinSummaryLine: 'पहले 3 अक्षरों के बाद हाइफ़न (-) अनिवार्य है। LLP की बाकी जानकारी केवल MCA21 मास्टर डेटा में होती है।',
    mcaNotePrefix: 'MCA21 मास्टर डेटा सूचना: ',
    verifyOnMca: 'MCA21 पोर्टल पर लाइव स्थिति जाँचें',
    validLabel: 'मान्य',
    invalidLabel: 'अमान्य',
    invalidFormatLabel: 'अमान्य फ़ॉर्मैट',
    copy: 'कॉपी',
    listingStatus: 'लिस्टिंग स्थिति',
    companyType: 'कंपनी का प्रकार',
    stateAndRoc: 'राज्य एवं RoC क्षेत्राधिकार',
    incorporationYear: 'पंजीकरण वर्ष',
    industryNic: 'उद्योग / NIC कोड',
    registrationNo: 'रजिस्ट्रेशन नंबर',
    issuesSingular: '1 सत्यापन त्रुटि मिली',
    issuesPlural: 'सत्यापन त्रुटियाँ मिलीं',
    fixToPrefix: 'सुधारें:',
    duplicateOf: 'डुप्लीकेट:',
    autoFormattedFrom: 'ऑटो-फ़ॉर्मैट:',
    refTitle: 'MCA21 कोड संदर्भ गाइड',
    refSubtitle: 'भारतीय CIN और LLPIN के नियम तथा राज्य-वार RoC कार्यालय',
    viewAllStates: 'सभी देखें:',
    hideAllStates: 'छुपाएँ',
    entityClarificationsTitle: 'हर भारतीय व्यवसाय के पास CIN या LLPIN नहीं होता',
    footerLeft: 'भारतीय CA, कंपनी सचिव (CS) और अनुपालन टीमों के लिए निर्मित।',
    footerRightPrefix: 'यह केवल फ़ॉर्मैट जाँच करता है। लाइव स्थिति की पुष्टि सदैव ',
    footerMcaLink: 'MCA21 मास्टर डेटा पोर्टल',
  },
};
