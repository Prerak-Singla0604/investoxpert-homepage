export type ProjectTag = "Luxury" | "New Launch" | "Premium" | "High ROI";
export type ProjectStatus = "ready-to-move" | "under-construction";

export interface Project {
  slug: string;
  name: string;
  location: string;
  city: string;
  developer: string;
  developerLogo: string;
  image: string;
  tag: ProjectTag;
  /** Price in lakhs, kept numeric so it can be sorted/filtered; formatted for display in the UI. */
  priceLakhs: number;
  configuration: string;
  possession: string;
  status: ProjectStatus;
  launchedAt: string;
  incrementScore: number;
}

export interface Developer {
  name: string;
  logo: string;
  width: number;
  height: number;
}

export interface CityMarket {
  name: string;
  image: string;
  avgPricePerSqFt: number;
}

export interface Article {
  title: string;
  summary: string;
  image: string;
  category: "Market Insights" | "Award" | "Media Coverage";
  source: { name: string; logo?: string; logoWidth?: number };
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface Office {
  city: string;
  type: "Head Office" | "Experience Centre";
  image: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
  mapUrl: string;
}

export interface Stat {
  value?: string;
  label: string;
  caption: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  city: string;
  role?: string;
  quote?: string;
  image: string;
}

export interface PastEvent {
  title: string;
  city: string;
  attendees: string;
  image: string;
}

export interface JourneyStep {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  image: string;
}

export interface Value {
  title: string;
  description: string;
  icon: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface EventDetails {
  id: string;
  brand: string;
  title: string;
  description: string;
  image: string;
  date: string;
  weekday: string;
  time: string;
  timezone: string;
  venue: { city: string; address: string };
}
