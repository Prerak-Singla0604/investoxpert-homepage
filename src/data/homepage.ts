/**
 * Homepage content, transcribed from the Figma design.
 *
 * This is local sample data. In a real product it would come from a CMS or an API.
 */
import type {
  Article,
  CityMarket,
  Developer,
  EventDetails,
  FaqItem,
  Feature,
  JourneyStep,
  Office,
  PastEvent,
  Project,
  Stat,
  Testimonial,
  Value,
} from "@/types";

const IMG = "/images";

export const contact = {
  phone: "+91 98800 83870",
  phoneHref: "tel:+919880083870",
  email: "info@investoxpert.com",
  address: "C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301",
};

export const trustedDevelopers: Developer[] = [
  { name: "Palm Olympia", logo: `${IMG}/trusted/palm-olympia.svg`, width: 88, height: 45 },
  { name: "M3M", logo: `${IMG}/trusted/m3m.svg`, width: 67, height: 33 },
  { name: "Lodha", logo: `${IMG}/trusted/lodha.svg`, width: 92, height: 15 },
  { name: "DLF", logo: `${IMG}/trusted/dlf.svg`, width: 84, height: 30 },
  { name: "Sobha Realty", logo: `${IMG}/trusted/sobha.svg`, width: 91, height: 33 },
  { name: "Omaxe", logo: `${IMG}/trusted/omaxe.svg`, width: 106, height: 31 },
  { name: "Emaar India", logo: `${IMG}/trusted/emaar.svg`, width: 64, height: 25 },
];

export const projects: Project[] = [
  {
    slug: "samsara-vilasa-2",
    name: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurgaon",
    city: "Gurgaon",
    developer: "Adani Realty",
    developerLogo: `${IMG}/developers/adani.png`,
    image: `${IMG}/projects/samsara-vilasa.jpg`,
    tag: "Luxury",
    priceLakhs: 497,
    configuration: "3, 4 BHK",
    possession: "Dec 2027",
    status: "under-construction",
    launchedAt: "2025-09-01",
    incrementScore: 9.2,
  },
  {
    slug: "ace-the-nest",
    name: "Ace The Nest Noida",
    location: "Sector 22A, Greater Noida",
    city: "Noida",
    developer: "ACE Group",
    developerLogo: `${IMG}/developers/ace.png`,
    image: `${IMG}/projects/ace-the-nest.jpg`,
    tag: "New Launch",
    priceLakhs: 55,
    configuration: "1 BHK residences",
    possession: "Dec 2026",
    status: "under-construction",
    launchedAt: "2025-11-15",
    incrementScore: 9.5,
  },
  {
    slug: "m3m-capital",
    name: "M3M Capital Gurgaon",
    location: "Sector 113, Gurugram",
    city: "Gurgaon",
    developer: "M3M India",
    developerLogo: `${IMG}/developers/m3m.png`,
    image: `${IMG}/projects/m3m-capital.jpg`,
    tag: "Premium",
    priceLakhs: 293,
    configuration: "2, 4 BHK residences",
    possession: "Dec 2026",
    status: "under-construction",
    launchedAt: "2025-06-10",
    incrementScore: 9.8,
  },
  {
    slug: "emaar-urban-oasis",
    name: "Emaar Urban Oasis",
    location: "Sector 71, Gurgaon",
    city: "Gurgaon",
    developer: "Emaar India",
    developerLogo: `${IMG}/trusted/emaar.svg`,
    image: `${IMG}/projects/emaar-urban-oasis.jpg`,
    tag: "High ROI",
    priceLakhs: 400,
    configuration: "3, 4 BHK residences",
    possession: "Dec 2027",
    status: "under-construction",
    launchedAt: "2025-03-20",
    incrementScore: 9.5,
  },
];

export const cityMarkets: CityMarket[] = [
  { name: "Gurgaon", image: `${IMG}/cities/gurgaon.jpg`, avgPricePerSqFt: 16500 },
  { name: "Noida", image: `${IMG}/cities/noida.jpg`, avgPricePerSqFt: 6250 },
  { name: "Pune", image: `${IMG}/cities/pune.jpg`, avgPricePerSqFt: 9200 },
  { name: "Mumbai", image: `${IMG}/cities/mumbai.jpg`, avgPricePerSqFt: 27000 },
  { name: "Bangalore", image: `${IMG}/cities/bangalore.jpg`, avgPricePerSqFt: 11000 },
];

// Ordered for the desktop 2x2 grid, which fills column by column.
export const insights: Article[] = [
  {
    title: "Regional Plan 2041: A New Era for NCR",
    summary: "Featured by United News of India.",
    image: `${IMG}/insights/regional-plan-2041.jpg`,
    category: "Market Insights",
    source: { name: "United News of India", logo: `${IMG}/publications/uni.png`, logoWidth: 18 },
  },
  {
    title: "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%",
    summary:
      "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR's fastest-growing investment destinations.",
    image: `${IMG}/insights/jewar-airport.jpg`,
    category: "Market Insights",
    source: { name: "News18", logo: `${IMG}/publications/news-nation.png`, logoWidth: 22 },
  },
  {
    title: "What Really Determines Real Estate Returns Today",
    summary:
      "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.",
    image: `${IMG}/insights/real-estate-returns.jpg`,
    category: "Market Insights",
    source: { name: "Outlook", logo: `${IMG}/publications/outlook.png`, logoWidth: 44 },
  },
  {
    title: "North Chennai's New Momentum",
    summary:
      "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.",
    image: `${IMG}/insights/north-chennai.jpg`,
    category: "Market Insights",
    source: { name: "Times Property", logo: `${IMG}/publications/times-property.png`, logoWidth: 93 },
  },
];

export const awards: Article[] = [
  {
    title: "Excellent Iconic Real Estate Consultancy",
    summary: "Awarded at ET Now Business Conclave & Awards",
    image: `${IMG}/awards/iconic-consultancy.jpg`,
    category: "Award",
    source: { name: "Economic Times" },
  },
  {
    title: "Excellence in Real Estate Consultancy (2025)",
    summary: "Awarded in ET Leadership Excellence Awards (North)",
    image: `${IMG}/awards/consultancy-2025.jpg`,
    category: "Award",
    source: { name: "Media Coverage" },
  },
  {
    title: "Emerging Proptech Brand of the Year",
    summary: "Awarded at ET Young Industry Leaders Awards 2025",
    image: `${IMG}/awards/proptech-brand.jpg`,
    category: "Award",
    source: { name: "Economic Times" },
  },
  {
    title: "Excellence in Real Estate Advisory Services (2024)",
    summary: "Awarded in Times Realty & Infrastructure Conclave",
    image: `${IMG}/awards/advisory-2024.jpg`,
    category: "Media Coverage",
    source: { name: "The Times Group", logo: `${IMG}/publications/media.png`, logoWidth: 40 },
  },
];

export const whyFeatures: Feature[] = [
  {
    title: "Verified Network",
    description:
      "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
    icon: `${IMG}/icons/why-verified.svg`,
  },
  {
    title: "Strategic Advisory",
    description:
      "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
    icon: `${IMG}/icons/why-advisory.svg`,
  },
  {
    title: "Research-Led Insights",
    description:
      "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
    icon: `${IMG}/icons/why-insights.svg`,
  },
  {
    title: "End-to-End Assistance",
    description:
      "From property selection to post-sales support, we stay with you throughout your investment journey.",
    icon: `${IMG}/icons/why-assistance.svg`,
  },
];

const officeDefaults = {
  hours: "Mon - Fri: 9:30 AM - 6:30 PM",
  phone: contact.phone,
  email: contact.email,
};

const mapUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const offices: Office[] = [
  {
    city: "Noida HQ",
    type: "Head Office",
    image: `${IMG}/offices/noida.jpg`,
    address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305",
    mapUrl: mapUrl("Riana Aurelia Sector 136 Noida"),
    ...officeDefaults,
  },
  {
    city: "Gurgaon",
    type: "Experience Centre",
    image: `${IMG}/offices/gurgaon.jpg`,
    address: "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018",
    mapUrl: mapUrl("JMD Megapolis Sohna Road Gurugram"),
    ...officeDefaults,
  },
  {
    city: "Dubai",
    type: "Experience Centre",
    image: `${IMG}/offices/dubai.jpg`,
    address:
      "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE",
    mapUrl: mapUrl("Conrad Business Towers Sheikh Zayed Road Dubai"),
    ...officeDefaults,
  },
  {
    city: "Mumbai (Thane West)",
    type: "Experience Centre",
    image: `${IMG}/offices/mumbai.jpg`,
    address: "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607",
    mapUrl: mapUrl("Lodha Supremus Kolshet Road Thane West"),
    ...officeDefaults,
  },
  {
    city: "Pune",
    type: "Experience Centre",
    image: `${IMG}/offices/pune.jpg`,
    address: "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045",
    mapUrl: mapUrl("Nyati Emporious Baner Pune"),
    ...officeDefaults,
  },
  {
    city: "Bangalore",
    type: "Experience Centre",
    image: `${IMG}/offices/bangalore.jpg`,
    address: "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043",
    mapUrl: mapUrl("Joy Life HRBR Layout Bengaluru"),
    ...officeDefaults,
  },
  {
    city: "Hyderabad",
    type: "Experience Centre",
    image: `${IMG}/offices/hyderabad.jpg`,
    address:
      "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072",
    mapUrl: mapUrl("Manjeera Trinity Corporate Kukatpally Hyderabad"),
    ...officeDefaults,
  },
  {
    city: "Kolkata",
    type: "Experience Centre",
    image: `${IMG}/offices/kolkata.jpg`,
    address:
      "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156",
    mapUrl: mapUrl("Mani Casadona Newtown Kolkata"),
    ...officeDefaults,
  },
];

export const stats: Stat[] = [
  { value: "8", label: "Experience Centres", caption: "Across India's key markets", icon: `${IMG}/icons/stat-centres.svg` },
  { value: "200+", label: "Investment Advisors", caption: "Certified real estate experts", icon: `${IMG}/icons/stat-advisors.svg` },
  { value: "5,000+", label: "Client Meetings", caption: "Successful consultations", icon: `${IMG}/icons/stat-meetings.svg` },
  { label: "Pan India Presence", caption: "Strong footprint. Local expertise. National reach.", icon: `${IMG}/icons/stat-presence.svg` },
];

export const testimonials: Testimonial[] = [
  {
    name: "Rahul & Nisha Malhotra",
    city: "Noida",
    role: "Homebuyers",
    quote:
      "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure.",
    image: `${IMG}/testimonials/malhotra.jpg`,
  },
  { name: "Vikram Mehta", city: "Mumbai", image: `${IMG}/testimonials/vikram-mehta.jpg` },
  { name: "Rahul Sharma", city: "Gurugram", image: `${IMG}/testimonials/rahul-sharma.jpg` },
  { name: "Rajeev Mehta", city: "Pune", image: `${IMG}/testimonials/rajeev-mehta.jpg` },
];

export const pastEvents: PastEvent[] = [
  { title: "MAPPIC 2025", city: "Delhi", attendees: "150+", image: `${IMG}/events/mappic-2025.jpg` },
  { title: "InvestoXpert Property Expo", city: "Noida", attendees: "350+", image: `${IMG}/events/property-expo.jpg` },
  { title: "Maha Property Day 2024", city: "Noida", attendees: "500+", image: `${IMG}/events/maha-property-day-2024.jpg` },
  { title: "Maha Property Day", city: "Noida", attendees: "500+", image: `${IMG}/events/maha-property-day.jpg` },
];

export const journeySteps: JourneyStep[] = [
  {
    title: "Select Property",
    subtitle: "Find Your Perfect Match",
    description: "Browse verified properties and choose the one that fits your needs and budget.",
    icon: `${IMG}/icons/step-1.svg`,
    image: `${IMG}/journey/step-1.jpg`,
  },
  {
    title: "Meet Our Expert",
    subtitle: "Guidance Every Step of the Way",
    description: "Get expert advice to help you make the right decision with confidence.",
    icon: `${IMG}/icons/step-2.svg`,
    image: `${IMG}/journey/step-2.jpg`,
  },
  {
    title: "Visit Property",
    subtitle: "See It for Yourself",
    description: "Schedule a visit and experience the property firsthand before making your choice.",
    icon: `${IMG}/icons/step-3.svg`,
    image: `${IMG}/journey/step-3.jpg`,
  },
  {
    title: "Loan Assistance",
    subtitle: "Easy Financing Options",
    description: "We help you find the right home loan with guidance throughout the process.",
    icon: `${IMG}/icons/step-4.svg`,
    image: `${IMG}/journey/step-4.jpg`,
  },
  {
    title: "Book Your Home",
    subtitle: "Make It Yours",
    description: "Complete the paperwork with our support and book your new home.",
    icon: `${IMG}/icons/step-5.svg`,
    image: `${IMG}/journey/step-5.jpg`,
  },
  {
    title: "Customer Support",
    subtitle: "We're Here for You",
    description: "Even after your purchase, we're here to help with any questions or assistance you need.",
    icon: `${IMG}/icons/step-6.svg`,
    image: `${IMG}/journey/step-6.jpg`,
  },
];

export const values: Value[] = [
  {
    title: "Integrity",
    description:
      "We believe every relationship begins with trust. That's why transparency guides every recommendation we make.",
    icon: `${IMG}/icons/value-integrity.svg`,
  },
  {
    title: "Accountability",
    description:
      "We take responsibility for outcomes, approaching every challenge with initiative and a solutions-first mindset.",
    icon: `${IMG}/icons/value-accountability.svg`,
  },
  {
    title: "Client Commitment",
    description:
      "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
    icon: `${IMG}/icons/value-commitment.svg`,
  },
  {
    title: "Excellence",
    description: "We continuously raise our standards and strive for exceptional execution in everything we do.",
    icon: `${IMG}/icons/value-excellence.svg`,
  },
];

/** The design shows the questions only; the answers are placeholder copy written for this build. */
export const faqs: FaqItem[] = [
  {
    question: "How does InvestoXpert help me choose the right property?",
    answer:
      "An advisor starts by understanding your budget, goals and timeline, then shortlists verified projects from Grade A developers and walks you through location, pricing and growth potential for each one.",
  },
  {
    question: "Do you charge any fees for consultation?",
    answer:
      "Your first consultation is free. Your advisor will explain any applicable charges upfront before you commit to anything.",
  },
  {
    question: "Can I get expert guidance for NRI investments?",
    answer:
      "Yes. Our team regularly assists NRI clients with remote site tours, documentation and the financing options available to them.",
  },
  {
    question: "How do I schedule a site visit or consultation?",
    answer:
      "Use the \"Schedule a Free Consultation\" button, call us or visit any of our experience centres. We'll arrange a visit at a time that suits you.",
  },
  {
    question: "What documents are required to book a property?",
    answer:
      "Typically a government photo ID, PAN card, address proof and passport-size photographs. Your advisor will share the exact checklist for the project you choose.",
  },
];

// Shown in the popup over the homepage. The design says "Sunday", but 25 August 2026 is a Tuesday.
export const upcomingEvent: EventDetails = {
  id: "property-expo-2026",
  brand: "InvestoXpert",
  title: "Property Expo 2026",
  description:
    "Meet leading developers, explore exclusive projects, and get one-on-one guidance from our real estate experts.",
  image: `${IMG}/events/property-expo-2026.jpg`,
  date: "25 August 2026",
  weekday: "Tuesday",
  time: "10:00 AM - 6:00 PM",
  timezone: "IST",
  venue: { city: "Noida", address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305." },
};
