export type ServiceCategory = "mariage" | "evenement" | "quotidien" | "ceremonie";

export interface Service {
  id: string;
  slug: string;
  category: ServiceCategory;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  startingPrice: number;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Mariage" | "Décontracté" | "Formel" | "Traditionnel";
  image: string;
  width: number;
  height: number;
  description?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  image: string;
}

export interface PricingTier {
  name: string;
  startingFrom: number;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  duration: string;
}

export interface Fabric {
  id: string;
  name: string;
  origin: string;
  description: string;
  image: string;
}
