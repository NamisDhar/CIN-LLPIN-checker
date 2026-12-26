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
  checkNumbers: string;
  entrySingular: string;
  entryPlural: string;
  validating: string;
  loadMixed: string;
  loadErrors: string;
  loadBatch: string;
  trySampleList: string;
  clear: string;
  autoFormatLabel: string;
  autoFormatHint: string;
  desktopPrivacy: string;
  quickFormatToggle: string;
  totalChecked: string;
  passedFormatChecks: string;
  valid: string;
  invalid: string;
  formatLooksGood: string;
  noFormattingErrors: string;
  needsFixing: string;
  companiesVsLlps: string;
  wrongLength: string;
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
  companyEntity: string;
  llpEntity: string;
  unknownEntity: string;
  copy: string;
  listingStatus: string;
  companyType: string;
  stateAndRoc: string;
  incorporationYear: string;
  industryNic: string;
  registrationNo: string;
  issuesSingular: string;
  issuesPlural: string;
  howToFix: string;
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
    clientSideBadge: 'Private · Browser only',
    formatGuide: 'Format Guide',
    heroTitle: 'CIN & LLPIN Checker',
    heroSubtitle:
      'Paste one or more Indian company numbers to check if they are valid and see what each part means.',
    indiaTag: 'Companies Act, 2013 & LLP Act, 2008',
    mobilePrivacy: 'Runs in your browser — nothing is uploaded',
    inputLabel: 'Paste CINs or LLPINs (one per line)',
    checkNumbers: 'Check Numbers',
    entrySingular: 'number',
    entryPlural: 'numbers',
    validating: 'Checking…',
    loadMixed: 'Try sample list',
    loadErrors: 'See error examples',
    loadBatch: '120-line sample',
    trySampleList: 'Try sample list',
    clear: 'Clear',
    autoFormatLabel: 'Auto-add missing hyphen in LLPINs',
    autoFormatHint: '(AAA1234 → AAA-1234)',
    desktopPrivacy: 'Private — nothing leaves your browser',
    quickFormatToggle: 'How a CIN / LLPIN is structured',
    totalChecked: 'Total Checked',
    passedFormatChecks: 'passed checks',
    valid: 'Valid',
    invalid: 'Invalid',
    formatLooksGood: 'Format looks good',
    noFormattingErrors: 'All clear',
    needsFixing: 'Needs fixing',
    companiesVsLlps: 'Companies / LLPs',
    wrongLength: 'wrong length',
    filterAll: 'All',
    filterValid: 'Valid',
    filterInvalid: 'Invalid',
    filterCompany: 'Company',
    filterLlp: 'LLP',
    searchPlaceholder: 'Search code, state, RoC…',
    cardsView: 'Cards',
    tableView: 'Table',
    copyValid: 'Copy Valid',
    copySummary: 'Share Summary',
    copied: 'Copied',
    exportCsv: 'Export CSV',
    noMatchesTitle: 'No matching numbers found',
    noMatchesBody: 'Clear your search box or switch the filter back to All.',
    resetFilters: 'Show all results',
    emptyTitle: 'Ready whenever you are',
    emptySubtitle:
      'Paste one or more CINs or LLPINs in the box above and press Check Numbers — or try a sample list to see how it works.',
    cinAnatomyTitle: 'Company CIN — 21 characters',
    llpinAnatomyTitle: 'LLP Number (LLPIN) — 8 characters',
    cinSummaryLine: 'Listed · Industry 17110 · Maharashtra · Year 1973 · Public Limited Company',
    llpinSummaryLine: '3 letters, a hyphen (-), and 4 numbers. Extra LLP details live only on MCA21.',
    mcaNotePrefix: 'Good to know: ',
    verifyOnMca: 'Check live LLP details on MCA21',
    validLabel: 'Valid',
    invalidLabel: 'Invalid',
    companyEntity: 'Company',
    llpEntity: 'LLP',
    unknownEntity: 'Unknown format',
    copy: 'Copy',
    listingStatus: 'Listing Status',
    companyType: 'Company Type',
    stateAndRoc: 'State & RoC Office',
    incorporationYear: 'Year Started',
    industryNic: 'Industry (NIC Code)',
    registrationNo: 'Registration No',
    issuesSingular: 'What needs fixing',
    issuesPlural: 'things need fixing',
    howToFix: 'How to fix:',
    fixToPrefix: 'Change to',
    duplicateOf: 'Same as line',
    autoFormattedFrom: 'Hyphen added to',
    refTitle: 'Full MCA21 Code Reference',
    refSubtitle: 'Company types, RoC offices, and common Indian business rules',
    viewAllStates: 'View all',
    hideAllStates: 'Hide',
    entityClarificationsTitle: 'Not every Indian business has a CIN or LLPIN',
    footerLeft: 'Built for Indian CAs, Company Secretaries, lawyers & business owners.',
    footerRightPrefix: 'Checks format only. Always confirm live status on the ',
    footerMcaLink: 'MCA21 Master Data portal',
  },
  hi: {
    brandSubtitle: 'MCA21 टूल्स · भारत',
    clientSideBadge: 'निजी · केवल ब्राउज़र में',
    formatGuide: 'फ़ॉर्मैट गाइड',
    heroTitle: 'CIN और LLPIN चेकर',
    heroSubtitle:
      'एक या अधिक भारतीय कंपनी नंबर पेस्ट करें — तुरंत जानें कि वे सही हैं या नहीं और हर हिस्से का मतलब क्या है।',
    indiaTag: 'कंपनी अधिनियम, 2013 एवं LLP अधिनियम, 2008',
    mobilePrivacy: 'केवल आपके ब्राउज़र में — कोई डेटा अपलोड नहीं होता',
    inputLabel: 'CIN या LLPIN पेस्ट करें (एक लाइन में एक)',
    checkNumbers: 'नंबर जाँचें',
    entrySingular: 'नंबर',
    entryPlural: 'नंबर',
    validating: 'जाँच हो रही है…',
    loadMixed: 'उदाहरण सूची आज़माएँ',
    loadErrors: 'त्रुटि उदाहरण देखें',
    loadBatch: '120-लाइन सूची',
    trySampleList: 'उदाहरण सूची आज़माएँ',
    clear: 'साफ़ करें',
    autoFormatLabel: 'LLPIN में छूटा हाइफ़न अपने-आप जोड़ें',
    autoFormatHint: '(AAA1234 → AAA-1234)',
    desktopPrivacy: 'निजी — आपका डेटा ब्राउज़र से बाहर नहीं जाता',
    quickFormatToggle: 'CIN / LLPIN की संरचना कैसी होती है',
    totalChecked: 'कुल जाँचे गए',
    passedFormatChecks: 'सही निकले',
    valid: 'सही',
    invalid: 'गलत',
    formatLooksGood: 'फ़ॉर्मैट सही है',
    noFormattingErrors: 'सब सही है',
    needsFixing: 'सुधार ज़रूरी है',
    companiesVsLlps: 'कंपनियाँ / LLP',
    wrongLength: 'गलत लंबाई',
    filterAll: 'सभी',
    filterValid: 'सही',
    filterInvalid: 'गलत',
    filterCompany: 'कंपनी',
    filterLlp: 'LLP',
    searchPlaceholder: 'कोड, राज्य, RoC खोजें…',
    cardsView: 'कार्ड',
    tableView: 'तालिका',
    copyValid: 'सही कॉपी करें',
    copySummary: 'सारांश शेयर करें',
    copied: 'कॉपी हुआ',
    exportCsv: 'CSV डाउनलोड',
    noMatchesTitle: 'कोई मिलान वाला नंबर नहीं मिला',
    noMatchesBody: 'खोज शब्द हटाएँ या फ़िल्टर को "सभी" पर बदलें।',
    resetFilters: 'सभी परिणाम दिखाएँ',
    emptyTitle: 'शुरू करने के लिए तैयार',
    emptySubtitle:
      'ऊपर बॉक्स में एक या अधिक CIN या LLPIN पेस्ट करके "नंबर जाँचें" दबाएँ, या उदाहरण सूची आज़माएँ।',
    cinAnatomyTitle: 'कंपनी CIN — 21 अक्षर/अंक',
    llpinAnatomyTitle: 'LLP नंबर (LLPIN) — 8 अक्षर/अंक',
    cinSummaryLine: 'लिस्टेड · उद्योग 17110 · महाराष्ट्र · वर्ष 1973 · पब्लिक लिमिटेड कंपनी',
    llpinSummaryLine: '3 अक्षर, एक हाइफ़न (-) और 4 अंक। बाकी LLP जानकारी केवल MCA21 पर होती है।',
    mcaNotePrefix: 'जानकारी: ',
    verifyOnMca: 'MCA21 पर लाइव LLP विवरण देखें',
    validLabel: 'सही',
    invalidLabel: 'गलत',
    companyEntity: 'कंपनी',
    llpEntity: 'LLP',
    unknownEntity: 'अमान्य फ़ॉर्मैट',
    copy: 'कॉपी',
    listingStatus: 'लिस्टिंग स्थिति',
    companyType: 'कंपनी का प्रकार',
    stateAndRoc: 'राज्य और RoC कार्यालय',
    incorporationYear: 'स्थापना वर्ष',
    industryNic: 'उद्योग (NIC कोड)',
    registrationNo: 'रजिस्ट्रेशन नंबर',
    issuesSingular: 'क्या सुधारना है',
    issuesPlural: 'चीज़ें सुधारनी हैं',
    howToFix: 'कैसे सुधारें:',
    fixToPrefix: 'बदलें:',
    duplicateOf: 'पंक्ति के समान:',
    autoFormattedFrom: 'हाइफ़न जोड़ा गया:',
    refTitle: 'पूरा MCA21 कोड संदर्भ',
    refSubtitle: 'कंपनी प्रकार, RoC कार्यालय और आम भारतीय नियम',
    viewAllStates: 'सभी देखें:',
    hideAllStates: 'छुपाएँ',
    entityClarificationsTitle: 'हर भारतीय व्यवसाय के पास CIN या LLPIN नहीं होता',
    footerLeft: 'भारतीय CA, कंपनी सचिव, वकीलों और व्यापारियों के लिए निर्मित।',
    footerRightPrefix: 'यह केवल फ़ॉर्मैट जाँचता है। लाइव स्थिति सदैव यहाँ देखें: ',
    footerMcaLink: 'MCA21 मास्टर डेटा पोर्टल',
  },
};
