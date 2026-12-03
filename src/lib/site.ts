export const site = {
  name: "ToolsePulse",
  url: "https://toolsepulse.co",
  tagline: "Pay & tax calculators for Africa",
  description:
    "Free salary, PAYE, VAT and payslip tools for Nigeria, Ghana, Kenya, Sierra Leone, Liberia and The Gambia, built on the 2026 rules. Every band and deduction shown, with sources.",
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
  ghBonusKpmg: {
    title: "Ghana — Taxation of international executives (bonus taxation)",
    publisher: "KPMG",
    url: "https://assets.kpmg.com/content/dam/kpmg/xx/pdf/2023/01/TIES-Ghana.pdf",
  },
  ghBonusOvertime: {
    title: "Ghana bonus and overtime tax",
    publisher: "TaxLawGH (MSL Business School)",
    url: "https://www.taxlawgh.com/ghana-bonus-overtime-tax",
  },
  ghNpra: {
    title: "National Pensions Regulatory Authority (three-tier pension scheme, Act 766)",
    publisher: "NPRA Ghana",
    url: "https://www.npra.gov.gh/",
  },
  ngPencom: {
    title: "National Pension Commission (Pension Reform Act 2014)",
    publisher: "PenCom",
    url: "https://www.pencom.gov.ng/",
  },
  ngFreelancers: {
    title: "Why freelancers and influencers can't escape Nigeria's new tax rules",
    publisher: "TechCabal",
    url: "https://techcabal.com/2025/10/06/nigeria-2026-tax-freelancers-influencers/",
  },
  slNraGuide: {
    title: "NRA Tax and Non-Tax Revenue Guide (October 2022) — PAYE bands, NASSIT, worked example",
    publisher: "National Revenue Authority, Sierra Leone",
    url: "https://www.sliepa.gov.sl/media/userfiles/subsite_198/files/2022%20NRA%20TAX%20GUIDE_0.pdf",
  },
  slFinanceAct2025: {
    title: "The Finance Act, 2025",
    publisher: "Ministry of Finance, Sierra Leone",
    url: "https://mof.gov.sl/wp-content/uploads/2025/01/The-Finance-Act-2025.pdf",
  },
  lrIncomeTax: {
    title: "Liberia income tax rate: complete breakdown of tax brackets",
    publisher: "Paymaster Liberia (Cardinal Point Advisors)",
    url: "https://paymasterliberia.com/blog/liberia-income-tax-rate-complete-breakdown",
  },
  keKraPaye: {
    title: "Pay As You Earn (PAYE) — tax bands, reliefs and deductions",
    publisher: "Kenya Revenue Authority",
    url: "https://www.kra.go.ke/images/publications/PAYE-AS-YOU-EARN-PAYE_4-01-2025.pdf",
  },
  kePwcRates: {
    title: "Kenya — Individual — Taxes on personal income",
    publisher: "PwC Worldwide Tax Summaries",
    url: "https://taxsummaries.pwc.com/kenya/individual/taxes-on-personal-income",
  },
  kePwcOther: {
    title: "Kenya — Individual — Other taxes (NSSF, SHIF, housing levy)",
    publisher: "PwC Worldwide Tax Summaries",
    url: "https://taxsummaries.pwc.com/kenya/individual/other-taxes",
  },
  kePwcDeductions: {
    title: "Kenya — Individual — Deductions (Tax Laws (Amendment) Act 2024)",
    publisher: "PwC Worldwide Tax Summaries",
    url: "https://taxsummaries.pwc.com/kenya/individual/deductions",
  },
  gmGraBrochure: {
    title: "Employment Income Tax (PAYE) brochure — rates and worked example",
    publisher: "Gambia Revenue Authority",
    url: "https://www.gra.gm/download-file/8d0ccc58-d217-11ed-9b31-029254d29bb1",
  },
  gmGraFaq: {
    title: "Domestic taxes FAQs — who pays PAYE",
    publisher: "Gambia Revenue Authority",
    url: "https://www.gra.gm/domestic-faqs",
  },
  gmBudget2025: {
    title: "Tax reforms introduced by The Gambia in the 2025 national budget",
    publisher: "iGrow Venture",
    url: "https://www.igrowventure.com/gambia-in-the-2025-tax-reforms/",
  },
  lrNasscorp: {
    title: "NASSCORP Liberia: everything employers and employees need to know",
    publisher: "Paymaster Liberia (Cardinal Point Advisors)",
    url: "https://paymasterliberia.com/blog/nasscorp-liberia-everything-you-need-to-know",
  },
} satisfies Record<string, Source>;
