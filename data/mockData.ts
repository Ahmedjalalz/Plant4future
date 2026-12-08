export type ZoneStatus = "Thriving" | "Active Planting" | "Upcoming";
export type ZoneAreaType =
  | "Public Park"
  | "Roadside Corridor"
  | "School Campus"
  | "Neighborhood Greenway"
  | "Canal Belt";

export interface ImpactMetric {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
  detail: string;
}

export interface PlantingZone {
  id: string;
  name: string;
  sector: string;
  areaType: ZoneAreaType;
  planted: number;
  target: number;
  species: string[];
  lastDriveDate: string;
  status: ZoneStatus;
  coolingImpact: string;
}

export interface SponsorshipEntry {
  id: string;
  sponsorName: string;
  sponsorType: "Resident" | "Local Business" | "Community Group";
  treesSponsored: number;
  assignedZone: string;
  dedicationNote: string;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SponsorshipRequestPayload {
  treeCount: number;
  estimatedContributionPkr: number;
  projectedTenYearCo2Kg: number;
  fullName: string;
  email: string;
  phone: string;
  dedicationOrOrg?: string;
  preferredZoneId: string;
  notes?: string;
  submittedAt: string;
}

export const COST_PER_TREE_PKR = 1500; // Average cost in Pakistan: native sapling, planting, tree guard, and 24-month care
export const CO2_KG_PER_TREE_10YR = 220; // ~22 kg/year * 10 years for mature urban canopy species

export const HERO_IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "trees-planted",
    label: "Trees Planted So Far",
    value: 52,
    detail: "Verified native saplings from our first 4 Lahore drives",
  },
  {
    id: "active-zones",
    label: "Lahore Pilot Sites",
    value: 4,
    suffix: " Sites",
    detail: "Model Town, Gulberg, Race Course & Bhati Gate",
  },
  {
    id: "projected-co2",
    label: "Est. 10-Yr CO₂ Offset",
    value: 11.4,
    suffix: " Tons",
    decimals: 1,
    detail: "Projected once our current 52 saplings mature",
  },
  {
    id: "care-checkins",
    label: "Saplings Guarded & Tracked",
    value: 100,
    suffix: "%",
    detail: "Every tree tagged, caged, and watered weekly by volunteers",
  },
];

export const TREE_PRESETS = [
  { count: 1, label: "1 Tree", tag: "Individual" },
  { count: 5, label: "5 Trees", tag: "Family Cluster" },
  { count: 15, label: "15 Trees", tag: "Street Shade" },
  { count: 50, label: "50 Trees", tag: "Mini Grove" },
] as const;

export const PLANTING_ZONES: PlantingZone[] = [
  {
    id: "model-town-perimeter",
    name: "Model Town Park Perimeter",
    sector: "Model Town · Lahore",
    areaType: "Public Park",
    planted: 18,
    target: 50,
    species: ["Amaltas", "Neem", "Kachnar"],
    lastDriveDate: "Nov 24, 2026",
    status: "Active Planting",
    coolingImpact: "Walking track shade",
  },
  {
    id: "gulberg-service-lane",
    name: "Gulberg III Service Lane",
    sector: "Gulberg III · Lahore",
    areaType: "Roadside Corridor",
    planted: 14,
    target: 40,
    species: ["Sukhchain", "Arjun", "Pilkan"],
    lastDriveDate: "Nov 17, 2026",
    status: "Active Planting",
    coolingImpact: "Asphalt heat relief",
  },
  {
    id: "bhati-gate-school",
    name: "Bhati Gate School Courtyard",
    sector: "Walled City · Lahore",
    areaType: "School Campus",
    planted: 8,
    target: 8,
    species: ["Neem", "Jamun", "Bakain"],
    lastDriveDate: "Oct 28, 2026",
    status: "Thriving",
    coolingImpact: "Pilot batch completed",
  },
  {
    id: "jilani-park-belt",
    name: "Jilani Park (Race Course) Belt",
    sector: "Shadman / Jail Rd · Lahore",
    areaType: "Public Park",
    planted: 12,
    target: 60,
    species: ["Amaltas", "Siris", "Kachnar"],
    lastDriveDate: "Dec 01, 2026",
    status: "Active Planting",
    coolingImpact: "Outer boundary buffer",
  },
  {
    id: "johar-town-block-g",
    name: "Johar Town Block G Greenway",
    sector: "Johar Town · Lahore",
    areaType: "Neighborhood Greenway",
    planted: 0,
    target: 50,
    species: ["Sukhchain", "Neem", "Amaltas"],
    lastDriveDate: "Scheduled Dec 19, 2026",
    status: "Upcoming",
    coolingImpact: "Next community drive",
  },
  {
    id: "canal-bank-stretch",
    name: "Canal Bank Road (Mall Stretch)",
    sector: "Canal Road · Lahore",
    areaType: "Canal Belt",
    planted: 0,
    target: 80,
    species: ["Arjun", "Pilkan", "Jamun"],
    lastDriveDate: "Planned Jan 2027",
    status: "Upcoming",
    coolingImpact: "Spring plantation target",
  },
];

export const RECENT_SPONSORSHIPS: SponsorshipEntry[] = [
  {
    id: "sp-0106",
    sponsorName: "Lahore Roast & Co.",
    sponsorType: "Local Business",
    treesSponsored: 15,
    assignedZone: "Gulberg III Service Lane",
    dedicationNote: "Supporting native shade along our neighborhood block",
    date: "Dec 02, 2026",
  },
  {
    id: "sp-0105",
    sponsorName: "Zainab & Bilal Raza",
    sponsorType: "Resident",
    treesSponsored: 12,
    assignedZone: "Jilani Park (Race Course) Belt",
    dedicationNote: "First family contribution to Plant4future.social",
    date: "Nov 30, 2026",
  },
  {
    id: "sp-0104",
    sponsorName: "Dr. Sanaullah Malik",
    sponsorType: "Resident",
    treesSponsored: 10,
    assignedZone: "Model Town Park Perimeter",
    dedicationNote: "For cleaner winter air and cooler Lahore summers",
    date: "Nov 24, 2026",
  },
  {
    id: "sp-0103",
    sponsorName: "Bhati Gate Alumni Circle",
    sponsorType: "Community Group",
    treesSponsored: 8,
    assignedZone: "Bhati Gate School Courtyard",
    dedicationNote: "Courtyard shade for primary school students",
    date: "Oct 28, 2026",
  },
  {
    id: "sp-0102",
    sponsorName: "Hamza & Ayesha Tariq",
    sponsorType: "Resident",
    treesSponsored: 5,
    assignedZone: "Model Town Park Perimeter",
    dedicationNote: "In memory of our grandfather, planted near C-Block",
    date: "Oct 19, 2026",
  },
  {
    id: "sp-0101",
    sponsorName: "Anonymous Resident",
    sponsorType: "Resident",
    treesSponsored: 2,
    assignedZone: "Gulberg III Service Lane",
    dedicationNote: "Small start—hoping to sponsor more next drive",
    date: "Oct 12, 2026",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Submit Sponsorship Request",
    description:
      "Choose how many native trees you want to sponsor, pick a Lahore pilot site (or let our team assign the next drive), and add an optional dedication.",
  },
  {
    step: "02",
    title: "Confirm Contribution & Allocation",
    description:
      "Our Lahore coordinator contacts you via WhatsApp or email within 24 hours with bank/JazzCash/SadaPay details and reserves your saplings.",
  },
  {
    step: "03",
    title: "Geo-Tagged Planting Proof",
    description:
      "Once your trees are planted in our weekend drive, we send you exact GPS coordinates, photos of your tagged saplings, and ongoing care updates.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "species-selection",
    question: "Which tree species do you plant in Lahore?",
    answer:
      "We plant hardy, native, and Lahore-adapted shade species—including Neem, Amaltas, Sukhchain, Pilkan, Arjun, Kachnar, and Jamun. We avoid fast-growing non-native ornamental trees that waste groundwater or break easily in monsoon winds.",
  },
  {
    id: "maintenance-care",
    question: "How do you ensure saplings actually survive after planting?",
    answer:
      "Planting is the easy part—survival is where most drives fail. Because we are starting small and focused in Lahore, every PKR 1,500 sponsorship includes a protective tree guard, initial mulching, and weekly volunteer watering check-ins for 24 months.",
  },
  {
    id: "corporate-bulk",
    question: "Can Lahore businesses or university groups sponsor a drive?",
    answer:
      "Yes. Local businesses, offices, and student societies can sponsor 15 or more trees for a dedicated street or park stretch, join our weekend planting morning in person, and receive a transparent photo and GPS log.",
  },
  {
    id: "donation-receipts",
    question: "Why don't you collect online card payments on this form?",
    answer:
      "As a transparent grassroots initiative, we verify our next planting slot before taking funds. Submitting the form reserves your trees; our team then shares official transfer details and sends a confirmation receipt once received.",
  },
];
