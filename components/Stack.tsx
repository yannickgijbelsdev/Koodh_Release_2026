import type { Lang } from "@/lib/i18n";

const tx = {
  h: { en: "What we build with", nl: "Waarmee we bouwen" },
  lead: {
    en: "Every app we make has the same four layers. A request comes in at the top, and the answer finds its way back up.",
    nl: "Elke app die we maken bestaat uit dezelfde vier lagen. Een vraag komt bovenaan binnen, en het antwoord vindt zijn weg terug naar boven.",
  },
};

const layers = [
  {
    role: { en: "Frontend", nl: "Frontend" },
    tools: ["Next.js"],
    text: { en: "The pages your visitors see. Fast, and fully readable for search engines.", nl: "De pagina’s die je bezoekers zien. Snel, en volledig leesbaar voor zoekmachines." },
  },
  {
    role: { en: "APIs", nl: "API’s" },
    tools: ["Clara API", "Clara Campaigns", "Clara Frames"],
    text: { en: "Your site, your newsletters and your live graphics talk to the same Clara.", nl: "Je site, je nieuwsbrieven en je livegraphics praten met dezelfde Clara." },
  },
  {
    role: { en: "Backend", nl: "Backend" },
    tools: ["Python"],
    text: { en: "The logic behind it: your data, your accounts and the links to other software.", nl: "De logica erachter: je gegevens, je accounts en de koppelingen met andere software." },
  },
  {
    role: { en: "AI", nl: "AI" },
    tools: ["Claude", "MCP"],
    text: { en: "Custom MCP connectors let Claude look things up and prepare work in your own tools.", nl: "Met MCP-koppelingen op maat zoekt Claude dingen op en bereidt het werk voor in je eigen programma’s." },
  },
];

/** The four layers of a Koodh app, with requests travelling down the line and answers coming back. */
export default function Stack({ lang }: { lang: Lang }) {
  return (
    <section className="wrap split stack-sec">
      <div><h2>{tx.h[lang]}</h2><p className="lead">{tx.lead[lang]}</p></div>
      <ol className="stack" data-in>
        <li className="stack-line" aria-hidden="true"><i /><i /><i /></li>
        {layers.map((l, n) => (
          <li key={l.role.en} className="layer" style={{ ["--n" as string]: n }}>
            <span className="node" aria-hidden="true" />
            <div>
              <p className="role">{l.role[lang]}</p>
              <p className="tools">{l.tools.map((t) => <b key={t}>{t}</b>)}</p>
              <p className="what">{l.text[lang]}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
