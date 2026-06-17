export const INQUIRE = "mailto:info@bitooda.io";
export const SALES = "mailto:sales@bitooda.io";

export type NavItem = { label: string; href: string; external?: boolean };

export const navItems: NavItem[] = [
  { label: "Vision", href: "/#vision" },
  { label: "Market", href: "/#market" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Announcements", href: "/announcements" },
  { label: "Careers", href: "/careers" },
];

export const footerLinks: NavItem[] = [
  { label: "Onboarding", href: "/onboarding" },
  { label: "Disclosures", href: "/disclosures" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Complaints", href: "/complaints" },
  { label: "Cybersecurity Notice", href: "/cybersecurity-notice" },
];

export const socialLinks: NavItem[] = [
  { label: "X", href: "#", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/bitooda", external: true },
];

export type Person = {
  index: string;
  initials: string;
  name: string;
  role: string;
  /** Short bio shown on the leadership card. */
  bio: string;
  /** Full bio shown on the dedicated /leadership/[slug] profile page. */
  fullBio: string;
  /** URL slug for the profile page (/leadership/<slug>). */
  slug: string;
  image: string;
  /** Tailwind object-position class for the photo crop (defaults to object-center). */
  imagePosition?: string;
};

export const team: Person[] = [
  {
    index: "01",
    initials: "TK",
    name: "Timothy Kelly",
    role: "CEO & Founder",
    bio: "20+ years in financial markets. Prior exits to ICE and StoneX.",
    fullBio:
      "Tim Kelly is a serial entrepreneur with over 25 years of expertise in financial markets. He founded Chatham Energy and built it into a leading energy derivatives brokerage firm, culminating in its sale to the Intercontinental Exchange (ICE) in 2007. While at ICE, he grew the natural gas derivatives franchise to be the leading global platform. Following his time at ICE, he founded Forward Insight Commodities, a brokerage firm that pioneered the delivery of actionable fundamental and volatility research on global energy markets. Tim led a successful exit to INTL FCStone in 2014. Tim is a graduate of Tufts University. He holds his Series 3, 4, 7, 24, 63 and 79 licenses with FINRA and NFA.",
    slug: "timothy-kelly",
    image: "/team/timothy-kelly.jpg",
  },
  {
    index: "02",
    initials: "TN",
    name: "Tom Nath",
    role: "Chief Operating Officer",
    bio: "Two decades in the U.S. Intelligence Community. Digital-asset regulatory expert.",
    fullBio:
      "Tom Nath was a 20-year professional with the U.S. Intelligence Community, where he managed analysts and technical experts advising senior U.S. policy leaders. He is an expert on U.S. and international digital asset regulatory issues, as well as global digital finance developments. Tom is a graduate of Princeton University, has a Master's degree in international economics from Johns Hopkins University, is a certified PMP, and completed FINRA's SIE.",
    slug: "tom-nath",
    image: "/team/tom-nath.jpeg",
  },
  {
    index: "03",
    initials: "EL",
    name: "Erika Liverani",
    role: "Chief Financial Officer",
    bio: "Strategic CFO delivering financial leadership, operational rigor, and value creation across financial, CPG and industrial sectors.",
    fullBio:
      "Erika Liverani is a seasoned senior executive with an accomplished career driving growth and transformation across global enterprises. She brings deep expertise in public company governance, international markets, and multi-channel business strategy. At PepsiCo, she was a trusted leader known for building high-performing cross-functional teams, fostering innovation, and driving continuous improvement to deliver measurable shareholder value. Earlier in her career, she worked at KPMG LLP. Erika holds a Bachelor in Science in Accounting from Fairfield University.",
    slug: "erika-liverani",
    image: "/team/erika-liverani.jpg",
    imagePosition: "object-top",
  },
  {
    index: "04",
    initials: "DB",
    name: "David Bellman",
    role: "AI and commodity researcher",
    bio: "28+ years of energy-industry expertise informing on-chain economic analysis.",
    fullBio:
      "David Bellman is a seasoned energy industry veteran with over 28 years of experience as an analyst, trader, consultant, and executive. His expertise lies in harnessing data to navigate complex energy markets and drive profitable investment strategies. David holds a Bachelor of Science in Chemical Engineering from the University of Texas at Austin.",
    slug: "david-bellman",
    image: "/team/david-bellman.jpeg",
  },
];

export const commodityLayer: string[] = [
  "Markets and derivatives",
  "Origination and structuring",
  "Hedging",
  "Price discovery",
  "Traditional contracts, prediction markets, perpetuals",
];

export const traditionalMarkets: string[] = [
  "GPU rental rates and memory futures and options",
  "Energy, power, natural gas, and nuclear fuels",
  "Base metals (copper, aluminum, etc.)",
  "Precious metals (silver, etc.)",
  "Rare earth minerals",
];

export const executionAssets: string[] = [
  "Powered land and development sites",
  "Data center and AI campus infrastructure",
  "Power generation and energy assets",
  "Grid infrastructure, transmission, and transformers",
  "Compute and GPU infrastructure",
  "Strategic acquisitions and infrastructure partnerships",
];

export type ProductLayer = { title: string; items: string[] };

export const productLayers: ProductLayer[] = [
  {
    title: "Markets & Derivatives",
    items: [
      "Compute rental rates, futures and options",
      "Infrastructure swaps",
      "Prediction markets",
      "Residual value swaps and markets",
    ],
  },
  {
    title: "Credit & Tokenization",
    items: [
      "AI-linked credit products",
      "Stablecoin products",
      "Structured hedging products",
      "Tokenized credit",
    ],
  },
  {
    title: "Advisory & Physical",
    items: ["Investment banking advisory services", "Site and power generation procurement"],
  },
];

export const marketplaceCategories: string[] = [
  "Commodity markets",
  "Infrastructure finance",
  "Power markets",
  "Capacity markets",
  "Structured credit markets",
];

// -----------------------------------------------------------------------------
// Careers
// -----------------------------------------------------------------------------
// Placeholder role copy — replace the fields below with the real role details
// when ready. Slug is used in the URL (/careers/<slug>) and in Supabase rows.
export type Role = {
  slug: string;
  title: string;
  location: string;
  department: string;
  arrangement: string;
  type: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
};

export const roles: Role[] = [
  {
    slug: "forward-deployed-engineer",
    title: "Forward Deployed Engineer",
    location: "Greenwich, CT",
    department: "Engineering",
    arrangement: "In-Office",
    type: "Full-time",
    summary:
      "Build and ship the product and platform that power BitOoda's market infrastructure for the intelligence economy. As a Forward Deployed Engineer you work close to the problem — partnering with our markets, advisory, and research teams to turn real institutional needs into production systems, and weaving AI and LLM-driven tooling through the stack. This is a hands-on builder role with broad ownership; we're open to a range of experience levels and care more about what you can build than years on a résumé.",
    responsibilities: [
      "Design, build, and ship core product and platform features across the stack — from data pipelines and APIs to the interfaces traders and counterparties actually use.",
      "Build AI-native tooling: integrate LLMs and agents into workflows, automate manual processes, and turn market and research data into usable intelligence.",
      "Embed with our markets, advisory, and research teams to scope real problems and translate them into reliable, well-instrumented systems.",
      "Own features end-to-end — prototype quickly, harden for production, and stay accountable for performance, correctness, and reliability.",
      "Help shape engineering practices, architecture, and tooling as the platform scales.",
    ],
    qualifications: [
      "Strong, hands-on software engineer who can own systems end-to-end; comfortable across the full stack and quick to pick up unfamiliar areas.",
      "Experience building and deploying AI/LLM-powered features — prompt design, retrieval, agents, or integrating model APIs into real products.",
      "Pragmatic builder who thrives with ambiguity and ships working software fast without sacrificing quality.",
      "Clear communicator who can work directly with non-engineering stakeholders to understand needs and deliver.",
      "Interest in financial markets, trading, or institutional infrastructure is a strong plus.",
    ],
  },
];

// -----------------------------------------------------------------------------
// Announcements
// -----------------------------------------------------------------------------
// Lightweight newsroom feed (title + date + category only — no detail pages).
// Display order = most recent first. Replace TBD dates with real ones, and set
// comingSoon: false (or remove it) on Compute Heat Rate once its copy is ready.
export type Announcement = {
  title: string;
  date: string; // ISO "YYYY-MM-DD" ("" when unknown / coming soon)
  dateLabel: string; // display string, e.g. "June 4, 2026" or "Coming soon"
  category: "Announcement" | "Insights";
  comingSoon?: boolean; // renders muted, non-clickable
  // Items with `body` are clickable and open a detail modal.
  summary?: string; // one-line shown under the modal title
  body?: string[]; // paragraphs rendered in the modal
  sourceUrl?: string; // optional "Read on LinkedIn" link
};

export const announcements: Announcement[] = [
  {
    title: "Compute Futures & Options Desk",
    date: "2026-06-04",
    dateLabel: "June 4, 2026",
    category: "Announcement",
    summary: "BitOoda's first dedicated desk for trading AI compute as a commodity.",
    body: [
      "BitOoda launched its Compute Futures & Options Desk — the foundation of an institutional marketplace for AI compute. As compute becomes a tradable commodity, the desk delivers price discovery, hedging, and risk management for buyers and sellers of GPU capacity.",
      "It anchors BitOoda's thesis that compute, power, and AI infrastructure are converging into a new asset class — one that needs purpose-built market structure to trade at institutional scale.",
    ],
  },
  {
    title: "Institutional Prediction Markets Desk",
    date: "2026-06-05",
    dateLabel: "June 5, 2026",
    category: "Announcement",
    summary: "An institutional OTC prediction-markets desk, trading seven days a week.",
    body: [
      "BitOoda launched its Institutional Prediction Markets Desk, offering OTC access to prediction markets seven days a week for buy-side firms, market makers, proprietary trading firms, hedge funds, and family offices (excluding sports).",
      "Operating as both a CFTC/NFA Introducing Broker and an SEC-regulated Broker-Dealer, the desk lets institutions transact across these emerging markets within a regulated framework. It follows the Compute Futures & Options Desk as prediction markets, compute, digital assets, power, commodities, and AI converge into a new asset class.",
      "BitOoda is hosting a launch event at the Core Club in New York City on June 22, 5:00–9:00 PM (711 Fifth Avenue, 18th Floor).",
    ],
    sourceUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7469162263904583680/",
  },
  {
    title: "Perpetual Futures Desk",
    date: "2026-06-05",
    dateLabel: "June 5, 2026",
    category: "Announcement",
    summary: "BitOoda's third trading desk, stood up in 60 hours.",
    body: [
      "BitOoda launched its Perpetual Futures desk — its third trading desk, built in 60 hours under what CEO Tim Kelly calls \"Operation Flywheel.\" The desk trades perpetual futures across the markets being reshaped by the AI Supercycle.",
      "Coverage spans compute infrastructure, power and natural gas, base metals (copper, aluminum), precious metals (silver), environmental markets, and AI-infrastructure derivatives. As compute becomes a commodity and liquidity fragments across venues, the desk provides market structure and risk management.",
    ],
    sourceUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7469288057016516608/",
  },
  { title: "Compute Working Group", date: "", dateLabel: "TBD", category: "Announcement" }, // TBD date — no details yet
  { title: "Compute Heat Rate", date: "", dateLabel: "Coming soon", category: "Insights", comingSoon: true },
];
