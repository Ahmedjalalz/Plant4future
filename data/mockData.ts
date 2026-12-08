export type ZoneStatus = "Thriving" | "Active Planting" | "Upcoming";
export type ZoneAreaType =
  | "Public Park"
  | "Roadside Corridor"
  | "School Campus"
  | "Neighborhood Greenway"
  | "Riverfront Buffer";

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
    label: "Trees Planted",
    value: 4820,
    detail: "Verified native saplings since 2023",
  },
  {
    id: "active-zones",
    label: "Active City Zones",
    value: 14,
    suffix: " Sectors",
    detail: "Prioritized by urban heat-island index",
  },
  {
    id: "annual-co2",
    label: "Est. Annual CO₂ Offset",
    value: 106,
    suffix: " Tons",
    detail: "Projected at current canopy maturity",
  },
  {
    id: "survival-rate",
    label: "Sapling Survival Rate",
    value: 94.2,
    suffix: "%",
    decimals: 1,
    detail: "Backed by 24-month municipal care",
  },
];

export const TREE_PRESETS = [
  { count: 1, label: "1 Tree", tag: "Individual" },
  { count: 5, label: "5 Trees", tag: "Family Cluster" },
  { count: 15, label: "15 Trees", tag: "Block Shade" },
  { count: 50, label: "50 Trees", tag: "Mini Grove" },
] as const;

export const PLANTING_ZONES: PlantingZone[] = [
  {
    id: "northgate-commons",
    name: "Northgate Commons Park",
    sector: "Sector 04 · North",
    areaType: "Public Park",
    planted: 420,
    target: 500,
    species: ["Red Maple", "Bur Oak", "Serviceberry"],
    lastDriveDate: "Nov 18, 2026",
    status: "Active Planting",
    coolingImpact: "-2.4°C peak shade",
  },
  {
    id: "meridian-corridor",
    name: "Meridian Avenue Corridor",
    sector: "Sector 02 · Central",
    areaType: "Roadside Corridor",
    planted: 310,
    target: 310,
    species: ["London Plane", "Ginkgo Biloba", "American Elm"],
    lastDriveDate: "Oct 29, 2026",
    status: "Thriving",
    coolingImpact: "-3.1°C asphalt offset",
  },
  {
    id: "oakridge-high",
    name: "Oakridge Secondary Campus",
    sector: "Sector 07 · East",
    areaType: "School Campus",
    planted: 185,
    target: 240,
    species: ["Tulip Poplar", "Eastern Redbud", "White Oak"],
    lastDriveDate: "Nov 24, 2026",
    status: "Active Planting",
    coolingImpact: "1,400 students shaded",
  },
  {
    id: "canal-greenway",
    name: "Millbrook Canal Greenway",
    sector: "Sector 09 · South",
    areaType: "Riverfront Buffer",
    planted: 640,
    target: 640,
    species: ["River Birch", "Swamp White Oak", "Sycamore"],
    lastDriveDate: "Oct 12, 2026",
    status: "Thriving",
    coolingImpact: "Stormwater retention",
  },
  {
    id: "cedar-alley-walk",
    name: "Cedar Street Pedestrian Walk",
    sector: "Sector 11 · West",
    areaType: "Neighborhood Greenway",
    planted: 140,
    target: 300,
    species: ["Hackberry", "Hornbeam", "Sweetgum"],
    lastDriveDate: "Nov 30, 2026",
    status: "Active Planting",
    coolingImpact: "High-heat residential",
  },
  {
    id: "harborview-fields",
    name: "Harborview Civic Fields",
    sector: "Sector 14 · South-East",
    areaType: "Public Park",
    planted: 60,
    target: 400,
    species: ["Bald Cypress", "Live Oak", "Red Maple"],
    lastDriveDate: "Scheduled Dec 19, 2026",
    status: "Upcoming",
    coolingImpact: "Winter-spring drive",
  },
];

export const RECENT_SPONSORSHIPS: SponsorshipEntry[] = [
  {
    id: "sp-1048",
    sponsorName: "Northside Roasters Co.",
    sponsorType: "Local Business",
    treesSponsored: 50,
    assignedZone: "Meridian Avenue Corridor",
    dedicationNote: "2026 Storefront Carbon Offset — Meridian Mini Grove",
    date: "Dec 04, 2026",
  },
  {
    id: "sp-1047",
    sponsorName: "Elena & Marcus Vance",
    sponsorType: "Resident",
    treesSponsored: 5,
    assignedZone: "Northgate Commons Park",
    dedicationNote: "In honor of our daughter Maya's 5th birthday",
    date: "Dec 02, 2026",
  },
  {
    id: "sp-1046",
    sponsorName: "Anonymous Resident",
    sponsorType: "Resident",
    treesSponsored: 15,
    assignedZone: "Cedar Street Pedestrian Walk",
    dedicationNote: "For cooler summer walks to the transit stop",
    date: "Nov 29, 2026",
  },
  {
    id: "sp-1045",
    sponsorName: "Oakridge PTA & Families",
    sponsorType: "Community Group",
    treesSponsored: 30,
    assignedZone: "Oakridge Secondary Campus",
    dedicationNote: "Class of 2026 Courtyard Shade Initiative",
    date: "Nov 24, 2026",
  },
  {
    id: "sp-1044",
    sponsorName: "Dr. Tariq Al-Mansoor",
    sponsorType: "Resident",
    treesSponsored: 10,
    assignedZone: "Millbrook Canal Greenway",
    dedicationNote: "Dedicated to the healthcare workers of Sector 09",
    date: "Nov 20, 2026",
  },
  {
    id: "sp-1043",
    sponsorName: "Harborline Architecture Studio",
    sponsorType: "Local Business",
    treesSponsored: 25,
    assignedZone: "Harborview Civic Fields",
    dedicationNote: "Annual civic sustainability pledge",
    date: "Nov 15, 2026",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Submit Sponsorship Request",
    description:
      "Select your tree count, choose a priority city zone (or let our arborists allocate where heat relief is needed most), and share any dedication details.",
  },
  {
    step: "02",
    title: "Complete Donation & Allocation",
    description:
      "Our civic coordinator emails your official sponsorship invoice, tax-deductible receipt link, and reserved sapling allocation within 1 business day.",
  },
  {
    step: "03",
    title: "Geo-Tagged Planting Confirmation",
    description:
      "Once your trees are planted in the next scheduled neighborhood drive, you receive GPS coordinates, species records, and biannual survival updates.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "species-selection",
    question: "How are tree species selected for each neighborhood?",
    answer:
      "Our municipal arborists select hardy, native, and climate-adapted species based on soil pH, overhead utility clearance, and drought tolerance. Diversifying species across every block prevents monoculture pests and maximizes long-term canopy survival.",
  },
  {
    id: "maintenance-care",
    question: "What does the 2-year maintenance coverage include?",
    answer:
      "Every sponsored tree includes a 24-month establishment plan: structural mulching, protective trunk guards against string trimmers, scheduled summer deep-watering during dry spells, and seasonal health inspections. If a sapling fails within two years, we replace it at zero cost.",
  },
  {
    id: "corporate-bulk",
    question: "Can local businesses sponsor a Mini Grove or bulk planting?",
    answer:
      "Yes. Businesses sponsoring 15 or more trees can designate a dedicated corridor or park cluster, receive a verified civic impact summary for ESG/annual reporting, and invite employees to join the neighborhood planting morning.",
  },
  {
    id: "donation-receipts",
    question: "When do I pay and how do donation receipts work?",
    answer:
      "Submitting the form reserves your sponsorship request without requiring an immediate card charge. Our team follows up within 24 hours with secure bank transfer, ACH, or card payment links and issues a formal charitable donation receipt immediately upon settlement.",
  },
];
