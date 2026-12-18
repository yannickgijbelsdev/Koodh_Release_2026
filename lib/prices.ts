import type { Lang, T } from "./i18n";

/**
 * Every price on the site, in euros. Based on the product list in Odoo
 * (koodh.odoo.com, Sales → Products), with the December 2026 price review. Change a number here when it changes in
 * Odoo and it changes on every page, in both languages.
 */
export const prices = {
  // Clara add-ins, invoiced per quarter
  claraRadio: 75,
  claraContent: 45,
  claraFrames: 30,
  claraCampaigns: 30,
  claraMonitor: 10,
  // Websites, one-off
  siteNonProfit: 750,
  siteBusiness: 1950,
  siteAllIn: 5500,
  sitePage: 150,
  siteFeature: 150,
  siteLanguage: 395,
  siteNews: 295,
  siteShop: 1500,
  siteHour: 75,
  siteHours10: 650,
  // Hosting and domains
  hostingBasic: 45,
  hostingStandard: 75,
  hostingPerformance: 180,
  supportWebsite: 180,
  supportHosting: 150,
  monitoring: 12,
  domainBe: 15,
  // Microsoft 365, per user per quarter
  m365Basic: 20.03,
  m365Standard: 40.03,
  m365Premium: 62.9,
  remoteHour: 70,
  // Xink e-mail signatures, per quarter
  xink10: 45,
  xinkExtra: 4.5,
  // Claude, per user per quarter
  claudePro: 58.08,
  claudeTeam: 72.6,
  claudeTeamPremium: 363,
  claudeMax: 290.4,
  customHour: 85,
};

export type Unit = "once" | "hour" | "quarter" | "userQuarter" | "year";

const units: Record<Unit, T> = {
  once: { en: "one-off", nl: "eenmalig" },
  hour: { en: "per hour", nl: "per uur" },
  quarter: { en: "per quarter", nl: "per kwartaal" },
  userQuarter: { en: "per user, per quarter", nl: "per gebruiker, per kwartaal" },
  year: { en: "per year", nl: "per jaar" },
};

/** "€ 1.450" / "€1,450", with cents only when there are cents. */
export function money(amount: number, lang: Lang) {
  const cents = Math.round(amount * 100) % 100 !== 0;
  const n = new Intl.NumberFormat(lang === "nl" ? "nl-BE" : "en-GB", { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: 2 }).format(amount);
  return lang === "nl" ? `€\u00a0${n}` : `€${n}`;
}

export const unit = (u: Unit, lang: Lang) => units[u][lang];

/** "Vanaf € 35 per kwartaal", for short places such as cards. */
export function short(o: { amount: number; unit: Unit; from?: boolean }, lang: Lang) {
  const from = o.from ? (lang === "nl" ? "Vanaf " : "From ") : "";
  return `${from}${money(o.amount, lang)} ${unit(o.unit, lang)}`;
}
