"use client";
import { useEffect, useSyncExternalStore } from "react";
import type { Lang } from "@/lib/i18n";

/**
 * Private customer or business. Prices in lib/prices.ts are without VAT (as in Odoo).
 * Private customers see them with 21% VAT, businesses without. The choice is kept in the
 * browser and set on <html data-mode> before the first paint (see modeScript).
 */
export type Mode = "private" | "business";
const KEY = "koodh-mode";
const VAT = 1.21;

export const modeScript = `try{document.documentElement.dataset.mode=localStorage.getItem("${KEY}")==="business"?"business":"private"}catch(e){document.documentElement.dataset.mode="private"}`;

const read = (): Mode => (typeof document !== "undefined" && document.documentElement.dataset.mode === "business" ? "business" : "private");
const listen = (cb: () => void) => {
  addEventListener("koodh-mode", cb);
  return () => removeEventListener("koodh-mode", cb);
};
export const useMode = () => useSyncExternalStore(listen, read, () => "private" as Mode);

export function setMode(m: Mode) {
  document.documentElement.dataset.mode = m;
  try { localStorage.setItem(KEY, m); } catch {}
  dispatchEvent(new Event("koodh-mode"));
}

const tx = {
  label: { en: "I'm buying as", nl: "Ik koop als" },
  private: { en: "Private person", nl: "Particulier" },
  business: { en: "Business", nl: "Bedrijf" },
  incl: { en: "Prices include 21% VAT", nl: "Prijzen inclusief 21% btw" },
  excl: { en: "Prices excluding VAT", nl: "Prijzen exclusief btw" },
};

/** The switch. It can sit on as many places as you like; they all stay in step. */
export function ModeSwitch({ lang, note = true, className = "" }: { lang: Lang; note?: boolean; className?: string }) {
  const mode = useMode();
  return (
    <div className={`mode ${className}`} data-novat>
      <div className="mode-sw" role="radiogroup" aria-label={tx.label[lang]}>
        {(["private", "business"] as Mode[]).map((m) => (
          <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)}>{tx[m][lang]}</button>
        ))}
      </div>
      {note && <p className="mode-note">{mode === "business" ? tx.excl[lang] : tx.incl[lang]}</p>}
    </div>
  );
}

/* ---- Rewriting the amounts on the page ---- */

const fmt = (n: number, lang: string) => {
  const nl = lang !== "en";
  const cents = Math.round(n * 100) % 100 !== 0;
  const s = new Intl.NumberFormat(nl ? "nl-BE" : "en-GB", { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: 2 }).format(n);
  return nl ? `€\u00a0${s}` : `€${s}`;
};
const parse = (s: string, lang: string) => Number(lang === "en" ? s.replace(/,/g, "") : s.replace(/\./g, "").replace(",", "."));
const RX = { nl: /€[\u00a0 ]?(\d{1,3}(?:\.\d{3})*(?:,\d{1,2})?)/g, en: /€(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?)/g };

const original = new WeakMap<Text, string>();
const written = new WeakMap<Text, string>();

function fix(node: Text, mode: Mode, lang: string) {
  if (node.parentElement?.closest("[data-novat],script,style")) return;
  const now = node.nodeValue ?? "";
  // React changed the text since we last wrote it: that is the new original
  if (written.get(node) !== now) original.set(node, now);
  const base = original.get(node) ?? now;
  if (!base.includes("€")) return;
  const rx = lang === "en" ? RX.en : RX.nl;
  const next = mode === "business" ? base : base.replace(rx, (_, n) => fmt(Math.round(parse(n, lang) * VAT * 100) / 100, lang));
  written.set(node, next);
  if (next !== now) node.nodeValue = next;
}

function sweep(root: Node, mode: Mode) {
  const lang = document.documentElement.lang || "en";
  if (root.nodeType === 3) return fix(root as Text, mode, lang);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) fix(n as Text, mode, lang);
}

/** Keeps every € amount on the page in step with the switch, also in the calculator as you click. */
export function VatSync() {
  const mode = useMode();
  useEffect(() => {
    sweep(document.body, mode);
    const mo = new MutationObserver((list) => {
      for (const r of list) {
        if (r.type === "characterData") sweep(r.target, mode);
        else r.addedNodes.forEach((n) => sweep(n, mode));
      }
    });
    mo.observe(document.body, { subtree: true, childList: true, characterData: true });
    return () => mo.disconnect();
  }, [mode]);
  return null;
}
