export interface Leader {
  name: string;
  role: string;
  title: string;
  email?: string;
  phone?: string;
  location: string;
  quote?: string;
  bio?: string;
}

export interface VideoQuote {
  id: string;
  author: string;
  title: string;
  affiliation: string;
  quote: string;
  tag: string;
  badgeColor?: string;
}

export interface Pillar {
  id: string;
  title: string;
  titleIndonesian: string;
  tagline: string;
  points: string[];
  iconName: string;
  accentColor: string;
}

export interface NominationData {
  id?: string;
  submitterName: string;
  submitterEmail: string;
  submitterPhone: string;
  submitterCity: string;
  heroName: string;
  heroCategory: string;
  heroCity: string;
  heroStory: string;
  supportingLinks?: string;
  createdAt?: string;
  referenceCode?: string;
  status?: "submitted" | "under_review" | "verified";
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  summary: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
  featured?: boolean;
}

export interface FoundationInfo {
  name: string;
  subName: string;
  deedNumber: string;
  deedDate: string;
  notary: string;
  location: string;
  address: string;
  aims: string;
  primaryDomain: string;
  defensiveDomains: string[];
  email?: string;
  logoUrl?: string;
  socialMedia: {
    handle: string;
    instagram: string;
    youtube: string;
    tiktok: string;
    facebook: string;
    threads: string;
  };
  metrics: {
    houseCostIDR: number;
    batch1Units: number;
    batch1TotalIDR: number;
    targetPresidentialHouses: string;
  };
}
