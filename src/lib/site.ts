export const site = {
  name: "ToolsePulse",
  url: "https://toolsepulse.co",
  tagline: "Pay & tax calculators for Nigeria and Ghana",
  description:
    "Free salary, PAYE and VAT calculators for Nigeria and Ghana, built on the 2026 rules: the Nigeria Tax Act 2025 and Ghana's Income Tax (Amendment) Act 2026. Every band and deduction shown.",
  email: "contact@toolsepulse.co",
  /** Date the tax rules on the site were last checked against the sources below. */
  rulesCheckedISO: "2026-12-02",
  rulesChecked: "2 December 2026",
};

export interface Source {
  title: string;
  publisher: string;
  url: string;
}

export const sources = {
  ngPwcRates: {
    title: "Nigeria — Individual — Taxes on personal income",
    publisher: "PwC Worldwide Tax Summaries",
    url: "https://taxsummaries.pwc.com/nigeria/individual/taxes-on-personal-income",
  },
  ngPwcDeductions: {
    title: "Nigeria — Individual — Deductions",
    publisher: "PwC Worldwide Tax Summaries",
    url: "https://taxsummaries.pwc.com/nigeria/individual/deductions",
  },
  ngEyAct: {
    title: "Nigeria Tax Act, 2025 has been signed — highlights",
    publisher: "EY Global Tax News",
    url: "https://www.ey.com/en_gl/technical/tax-alerts/nigeria-tax-act-2025-has-been-signed-highlights",
  },
  ngActText: {
    title: "Nigeria Tax Act, 2025 (full text, PDF)",
    publisher: "Africa Check mirror",
    url: "https://africacheck.org/sites/default/files/media/documents/2025-07/NIGERIA-TAX-ACT-2025.pdf",
  },
  ngRentRelief: {
    title: "Rent relief allowance under the 2025 Nigeria Tax Act",
    publisher: "Forvis Mazars Nigeria",
    url: "https://www.forvismazars.com/ng/en/services/tax/nigeria-s-tax-reform-in-focus/rent-relief-allowance-under-2025-nigeria-tax-act",
  },
  ngFiling: {
    title: "Know your taxes: the tax reforms and your statutory filing obligations",
    publisher: "Mondaq",
    url: "https://www.mondaq.com/nigeria/tax-authorities/1691640/know-your-taxes-the-tax-reforms-and-your-statutory-filing-obligations-a-simplified-guide",
  },
  ngDeadlines: {
    title: "Employers, individuals must file tax returns by January 31, March 31",
    publisher: "AllAfrica / ThisDay",
    url: "https://allafrica.com/stories/202602020547.html",
  },
  ghMercans: {
    title: "Ghana: revised personal income tax (PAYE) rates from 1 September 2026",
    publisher: "Mercans",
    url: "https://mercans.com/resources/statutory-alerts/ghana-revised-personal-income-tax-paye-rates-1st-september-2026/",
  },
  ghAkatua: {
    title: "Ghana PAYE tax changes 2026: new rates effective September 1",
    publisher: "Akatua",
    url: "https://www.akatua.com/blog/ghana-paye-tax-changes-2026-new-rates",
  },
  ghGra: {
    title: "Ghana Revenue Authority",
    publisher: "GRA",
    url: "https://gra.gov.gh/",
  },
  ghVatKpmg: {
    title: "Ghana: VAT measures in 2026 budget enacted",
    publisher: "KPMG",
    url: "https://kpmg.com/us/en/taxnewsflash/news/2026/02/ghana-vat-measures-2026-budget-enacted.html",
  },
  ghVatEy: {
    title: "Ghana's Parliament enacts several indirect tax laws effective 1 January 2026",
    publisher: "EY Global Tax News",
    url: "https://taxnews.ey.com/news/2026-0163-ghanas-parliament-enacts-several-indirect-tax-related-laws-effective-1-january-2026",
  },
  ghVatThreshold: {
    title: "GRA raises VAT registration threshold to GH¢750,000, cuts rate to 20% from Jan 2026",
    publisher: "MyJoyOnline",
    url: "https://www.myjoyonline.com/vat-reforms-gra-raises-registration-threshold-to-gh¢750000-cuts-rate-to-20-from-jan-2026/",
  },
} satisfies Record<string, Source>;
