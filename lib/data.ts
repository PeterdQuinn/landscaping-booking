// ============================================================
// TYPES
// ============================================================

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  priceUnit: string;
  duration: string;
  icon: string;
  features: string[];
  popular?: boolean;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  companyName?: string;
  service: Service;
  date: string;
  time: string;
  address: string;
  notes?: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
  propertySize?: string;
}

export interface TargetCompany {
  id: string;
  name: string;
  industry: string;
  contactName: string;
  contactEmail: string;
  estimatedValue: string;
  status: "prospect" | "contacted" | "proposal" | "won" | "lost";
  properties: number;
  notes?: string;
}

// ============================================================
// SERVICES
// ============================================================

export const SERVICES: Service[] = [
  {
    id: "lawn-maintenance",
    name: "Lawn Maintenance",
    description:
      "Regular mowing, edging, and trimming to keep your property looking sharp year-round.",
    price: 85,
    priceUnit: "per visit",
    duration: "1-2 hours",
    icon: "🌿",
    features: [
      "Mowing & edging",
      "Trimming & blowing",
      "Seasonal adjustments",
      "Weekly or bi-weekly",
    ],
  },
  {
    id: "landscape-design",
    name: "Landscape Design",
    description:
      "Custom landscape architecture from concept to installation. Transform your outdoor space.",
    price: 2500,
    priceUnit: "starting at",
    duration: "2-6 weeks",
    icon: "🎨",
    features: [
      "3D design renders",
      "Plant selection guide",
      "Irrigation planning",
      "Full installation",
    ],
    popular: true,
  },
  {
    id: "irrigation",
    name: "Irrigation Systems",
    description:
      "Smart irrigation installation and repair. Save water and keep your landscape thriving.",
    price: 1200,
    priceUnit: "starting at",
    duration: "1-3 days",
    icon: "💧",
    features: [
      "Smart controllers",
      "Drip & spray zones",
      "Rain sensors",
      "Seasonal programming",
    ],
  },
  {
    id: "hardscape",
    name: "Hardscaping",
    description:
      "Patios, walkways, retaining walls, and outdoor living spaces built to last.",
    price: 5000,
    priceUnit: "starting at",
    duration: "1-4 weeks",
    icon: "🧱",
    features: [
      "Pavers & natural stone",
      "Retaining walls",
      "Fire pits & kitchens",
      "Drainage solutions",
    ],
  },
  {
    id: "tree-service",
    name: "Tree Service",
    description:
      "Professional tree trimming, removal, and health assessments by certified arborists.",
    price: 350,
    priceUnit: "starting at",
    duration: "Half day",
    icon: "🌳",
    features: [
      "Pruning & shaping",
      "Removal & stump grinding",
      "Health assessments",
      "Emergency service",
    ],
  },
  {
    id: "commercial",
    name: "Commercial Grounds",
    description:
      "Full-service commercial property maintenance. HOAs, offices, retail, and multi-family.",
    price: 500,
    priceUnit: "per month",
    duration: "Ongoing",
    icon: "🏢",
    features: [
      "Custom maintenance plans",
      "Snow removal add-on",
      "24/7 emergency response",
      "Dedicated account manager",
    ],
    popular: true,
  },
];

// ============================================================
// TIME SLOTS
// ============================================================

export const TIME_SLOTS: TimeSlot[] = [
  { time: "8:00 AM", available: true },
  { time: "9:00 AM", available: true },
  { time: "10:00 AM", available: false },
  { time: "11:00 AM", available: true },
  { time: "12:00 PM", available: true },
  { time: "1:00 PM", available: false },
  { time: "2:00 PM", available: true },
  { time: "3:00 PM", available: true },
  { time: "4:00 PM", available: true },
  { time: "5:00 PM", available: false },
];

// ============================================================
// PROPERTY SIZES
// ============================================================

export const PROPERTY_SIZES = [
  { label: "Small (under 5,000 sq ft)", value: "small" },
  { label: "Medium (5,000 - 15,000 sq ft)", value: "medium" },
  { label: "Large (15,000 - 40,000 sq ft)", value: "large" },
  { label: "Estate (40,000+ sq ft)", value: "estate" },
  { label: "Commercial Property", value: "commercial" },
];

// ============================================================
// MOCK BOOKINGS (for dashboard demo)
// ============================================================

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: "BK-001",
    customerName: "Sarah Mitchell",
    customerEmail: "sarah@greenvalley.com",
    customerPhone: "(555) 234-5678",
    companyName: "Green Valley HOA",
    service: SERVICES[0],
    date: "2026-04-05",
    time: "9:00 AM",
    address: "1200 Green Valley Dr, Phoenix AZ 85016",
    status: "confirmed",
    createdAt: "2026-03-28",
    propertySize: "large",
  },
  {
    id: "BK-002",
    customerName: "James Rodriguez",
    customerEmail: "james.r@desertpeak.com",
    customerPhone: "(555) 345-6789",
    companyName: "Desert Peak Properties",
    service: SERVICES[1],
    date: "2026-04-07",
    time: "10:00 AM",
    address: "8400 E Camelback Rd, Scottsdale AZ 85251",
    notes: "Full redesign of front courtyard. Client wants desert-modern aesthetic.",
    status: "pending",
    createdAt: "2026-03-30",
    propertySize: "estate",
  },
  {
    id: "BK-003",
    customerName: "Lisa Chen",
    customerEmail: "lchen@sunwestmgmt.com",
    customerPhone: "(555) 456-7890",
    companyName: "Sunwest Management",
    service: SERVICES[5],
    date: "2026-04-03",
    time: "8:00 AM",
    address: "2100 W Camelback Rd, Phoenix AZ 85015",
    status: "confirmed",
    createdAt: "2026-03-25",
    propertySize: "commercial",
  },
  {
    id: "BK-004",
    customerName: "Mike Thompson",
    customerEmail: "mike@thompsonhome.com",
    customerPhone: "(555) 567-8901",
    service: SERVICES[3],
    date: "2026-04-10",
    time: "8:00 AM",
    address: "4522 N 36th St, Phoenix AZ 85018",
    notes: "Backyard patio with built-in grill area.",
    status: "pending",
    createdAt: "2026-04-01",
    propertySize: "medium",
  },
  {
    id: "BK-005",
    customerName: "Karen Wright",
    customerEmail: "karen.w@copperstate.com",
    customerPhone: "(555) 678-9012",
    companyName: "Copper State Realty",
    service: SERVICES[4],
    date: "2026-04-04",
    time: "11:00 AM",
    address: "7700 E Gainey Ranch Rd, Scottsdale AZ 85258",
    status: "completed",
    createdAt: "2026-03-20",
    propertySize: "estate",
  },
];

// ============================================================
// TARGET COMPANIES (for pipeline demo)
// ============================================================

export const TARGET_COMPANIES: TargetCompany[] = [
  {
    id: "TC-001",
    name: "Meridian Property Group",
    industry: "Property Management",
    contactName: "David Nguyen",
    contactEmail: "d.nguyen@meridianpg.com",
    estimatedValue: "$48,000/yr",
    status: "proposal",
    properties: 12,
    notes: "Interested in full grounds maintenance for 12 multi-family properties across Phoenix metro.",
  },
  {
    id: "TC-002",
    name: "Sonoran Heights HOA",
    industry: "HOA",
    contactName: "Patricia Gomes",
    contactEmail: "pgomes@sonoranheights.org",
    estimatedValue: "$36,000/yr",
    status: "contacted",
    properties: 1,
    notes: "450-unit community. Current vendor contract ends Q2. Decision by May.",
  },
  {
    id: "TC-003",
    name: "Arcadia Commercial Partners",
    industry: "Commercial Real Estate",
    contactName: "Tom Blackwell",
    contactEmail: "tblackwell@arcadiacp.com",
    estimatedValue: "$72,000/yr",
    status: "prospect",
    properties: 8,
    notes: "8 office parks and retail centers. Would include irrigation and hardscape maintenance.",
  },
  {
    id: "TC-004",
    name: "Pinnacle Resort & Spa",
    industry: "Hospitality",
    contactName: "Rachel Kim",
    contactEmail: "rkim@pinnacleresort.com",
    estimatedValue: "$55,000/yr",
    status: "won",
    properties: 1,
    notes: "Signed! Full landscape redesign + ongoing maintenance. Phase 1 starts April.",
  },
  {
    id: "TC-005",
    name: "Valley Health Systems",
    industry: "Healthcare",
    contactName: "Dr. Alan Foster",
    contactEmail: "afoster@valleyhealth.org",
    estimatedValue: "$28,000/yr",
    status: "contacted",
    properties: 4,
    notes: "4 clinic locations across East Valley. Need low-maintenance, ADA-compliant landscaping.",
  },
  {
    id: "TC-006",
    name: "Cactus Unified School District",
    industry: "Education",
    contactName: "Maria Sandoval",
    contactEmail: "msandoval@cactususd.org",
    estimatedValue: "$95,000/yr",
    status: "prospect",
    properties: 15,
    notes: "15 school campuses. Public bid process — RFP expected June.",
  },
];

// ============================================================
// TESTIMONIALS
// ============================================================

export const TESTIMONIALS = [
  {
    name: "Jennifer Adams",
    role: "Property Manager, Meridian Group",
    quote:
      "They transformed our common areas completely. Resident satisfaction scores jumped 40% in the first quarter after the redesign.",
    rating: 5,
  },
  {
    name: "Robert Diaz",
    role: "Homeowner, Arcadia",
    quote:
      "The team designed a backyard that feels like a private resort. The craftsmanship on the stonework is incredible.",
    rating: 5,
  },
  {
    name: "Amanda Liu",
    role: "HOA Board President",
    quote:
      "Reliable, professional, and their commercial pricing saved us 20% over our previous vendor. Wish we'd switched sooner.",
    rating: 5,
  },
];

// ============================================================
// STATS
// ============================================================

export const STATS = [
  { value: "2,400+", label: "Properties Maintained" },
  { value: "15", label: "Years in Business" },
  { value: "98%", label: "Client Retention" },
  { value: "50+", label: "Team Members" },
];
