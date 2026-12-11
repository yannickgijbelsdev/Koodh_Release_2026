export const site = {
  name: "Koodh",
  url: "https://koodh.com",
  tagline: "The right team for your IT solutions",
  description:
    "Koodh builds websites, sets up and manages Microsoft 365 and keeps office Wi-Fi and networks running for businesses. One small team, from first question to ongoing support.",
  email: "info@koodh.com",
  paymentsEmail: "payments@koodh.com",
  kvk: "42066318",
  claraUrl: "https://clr.koodh.com",
  mediaGroupUrl: "https://koodhmediagroup.com",
  founders: ["Chiel van Gansewinkel", "Yannick Gijbels"],
};

export type Diagram = "websites" | "m365" | "network" | "support";

export type Service = {
  slug: string;
  kicker: string;
  what: string;
  diagram: Diagram;
  number: string;
  name: string;
  short: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  includes: { title: string; text: string }[];
  tools: string[];
};

export const services: Service[] = [
  {
    slug: "websites",
    kicker: "Websites & web apps",
    what: "Websites and web apps, designed and built from scratch.",
    diagram: "websites",
    number: "01",
    name: "Websites & web apps",
    short: "Designed and built from scratch, then kept up to date.",
    summary: "Your website or web app, designed around your brand and built by us. After launch we handle hosting, updates and backups.",
    seoTitle: "Website development",
    seoDescription:
      "Custom websites and web apps, designed and built from scratch by Koodh. Including hosting, domains, SSL, updates and backups after launch.",
    intro: [
      "We start with what your site needs to do: inform, sell, take bookings, publish news. Then we design and build it around your brand, without a template that a thousand other sites share.",
      "After launch we stay on. Hosting, domains, SSL, updates and backups are taken care of, so you are never stuck with a site nobody maintains.",
    ],
    includes: [
      { title: "Design and development", text: "A site built for your content and your visitors, fast on every screen." },
      { title: "Web apps and client portals", text: "Booking flows, dashboards and portals that connect to the tools you already use." },
      { title: "News and content with Clara", text: "Publish news and updates yourself through Clara, our own content platform." },
      { title: "Hosting, domains and SSL", text: "We host and monitor your site and keep certificates and domains in order." },
      { title: "Updates and backups", text: "Regular updates and backups, so the site stays secure and nothing gets lost." },
    ],
    tools: ["Next.js", "React", "Clara", "Cloudflare"],
  },
  {
    slug: "microsoft-365",
    kicker: "Cloud workplace",
    what: "Your mail, Teams, files and signatures, set up properly.",
    diagram: "m365",
    number: "02",
    name: "Microsoft 365",
    short: "Mail, Teams, files and signatures, set up properly.",
    summary: "We move your mail and files, set up Teams and SharePoint, roll out Xink signatures and keep every account and device secure.",
    seoTitle: "Microsoft 365 setup and management",
    seoDescription:
      "Microsoft 365 migration, setup and management by Koodh: mail, Teams, SharePoint, OneDrive, licences, device management and Xink e-mail signatures.",
    intro: [
      "We move your mailboxes and files, set up Teams, SharePoint and OneDrive, and make sure every account and device is secure.",
      "After that we manage it: new colleagues, licences, shared mailboxes and devices. It just keeps working, and you have one team to ask when something changes.",
    ],
    includes: [
      { title: "Mail and file migration", text: "From your old provider or server to Microsoft 365, without losing mail or files." },
      { title: "Teams, SharePoint and OneDrive", text: "A clear structure for chats, shared files and team sites." },
      { title: "Users, licences and devices", text: "Accounts, licences and laptops managed with Entra ID and Intune." },
      { title: "Security and backups", text: "Multi-factor sign-in, sensible policies and backups of your data." },
      { title: "Xink e-mail signatures", text: "One signature in your house style in every mailbox, automatic for new colleagues." },
    ],
    tools: ["Microsoft 365", "Entra ID", "Intune", "Xink"],
  },
  {
    slug: "networks",
    kicker: "IT infrastructure",
    what: "Wi-Fi that reaches every room.",
    diagram: "network",
    number: "03",
    name: "Wi-Fi & networks",
    short: "Fast, stable Wi-Fi in every corner of the office.",
    summary: "We visit, measure and install a network that simply works, with separate networks for staff and guests. Then we keep an eye on it.",
    seoTitle: "Office Wi-Fi and networks",
    seoDescription:
      "Office Wi-Fi and network installation by Koodh: site visit, Ubiquiti UniFi and TP-Link Omada, separate staff and guest networks, monitoring and maintenance.",
    intro: [
      "We visit your office, measure where the signal drops and install a network that covers every room, with separate networks for staff and guests.",
      "Afterwards we monitor it remotely and step in before you notice a problem.",
    ],
    includes: [
      { title: "Site visit and advice", text: "We measure your space and advise on what you need, not more." },
      { title: "Ubiquiti UniFi and TP-Link Omada", text: "Reliable business equipment, installed and configured by us." },
      { title: "Staff and guest networks", text: "Guests get internet, your files and printers stay on a separate network." },
      { title: "Secure remote access", text: "Private networks with ZeroTier so you can reach the office safely from anywhere." },
      { title: "Monitoring and maintenance", text: "Updates and monitoring, so problems are fixed before they cost you a working day." },
    ],
    tools: ["Ubiquiti UniFi", "TP-Link Omada", "ZeroTier"],
  },
  {
    slug: "it-support",
    kicker: "One point of contact",
    what: "Someone who knows your whole setup, and comes by when something breaks.",
    diagram: "support",
    number: "04",
    name: "IT management & support",
    short: "One point of contact for your whole setup.",
    summary: "Accounts, licences, domains and devices in one overview. When something breaks we help remotely first, and come by when needed.",
    seoTitle: "IT management and on-site support",
    seoDescription:
      "IT management and support by Koodh: accounts, licences, domains, DNS and hosting in one overview, remote help, on-site visits, laptop and printer support.",
    intro: [
      "Accounts, licences, domains, hosting: it adds up quickly. We keep track of all of it, so you have one place to go when something needs changing.",
      "When something breaks we start remotely, because that is often the quickest fix. If that does not solve it, we come by, whether it is a laptop that will not start or a printer that will not print.",
    ],
    includes: [
      { title: "Accounts and licences", text: "Who has access to what, and which licences you actually pay for." },
      { title: "Domains, DNS and hosting", text: "Managed in Microsoft, Google and Cloudflare, documented in one place." },
      { title: "Remote help", text: "Quick support over a remote session, often the fastest fix." },
      { title: "On-site visits", text: "When remote is not enough, we come to your office." },
      { title: "Laptops, PCs and printers", text: "Setup, repair and replacement of the hardware your team works with." },
    ],
    tools: ["Microsoft", "Google Workspace", "Cloudflare"],
  },
];

export const claraProducts = [
  {
    name: "Clara",
    use: "Websites & radio",
    text: "Post news, plan your radio schedule and keep an eye on your ZeroTier network from one dashboard.",
    features: ["News", "Radio schedule", "ZeroTier monitoring"],
  },
  {
    name: "Clara Frames",
    use: "Broadcast",
    text: "Graphics for your livestream, like lower thirds, placards and a news ticker, controlled from your browser.",
    features: ["Lower thirds", "Placards", "Live ticker"],
  },
  {
    name: "Clara Campaigns",
    use: "Newsletters & marketing",
    text: "Write, send and follow up newsletters and marketing mails in one place.",
    features: ["Newsletters", "Campaigns", "Audiences"],
  },
];

export const clients = [
  { name: "Studio Wonderland", kind: "Creative studio", logo: "/img/clients/studio-wonderland.png", h: 40 },
  { name: "Radiogroep", kind: "Radio & broadcast", logo: "/img/clients/radiogroep.png", h: 30 },
  { name: "Thomas More", kind: "University college", logo: "/img/clients/thomas-more.png", h: 46 },
];

export const demoMail = (product: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(`Demo request: ${product}`)}`;

export const brands = [
  { name: "Microsoft 365", src: "/img/brand/microsoft.png" },
  { name: "Google", src: "/img/brand/google.png" },
  { name: "Cloudflare", src: "/img/brand/cloudflare.png" },
  { name: "Ubiquiti UniFi", src: "/img/brand/ubiquiti.png" },
  { name: "Xink", src: "/img/brand/xink.png" },
];
