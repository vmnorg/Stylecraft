import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number, currency = "EUR", locale = "fr-FR") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export const siteConfig = {
  name: "StyleCraft",
  tagline: "L'art du sur-mesure",
  description:
    "StyleCraft façonne des costumes et tenues sur-mesure pour les moments qui comptent — mariages, célébrations et quotidien — avec un savoir-faire artisanal accessible.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://stylecraft.example.com",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+212 684-271657",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "212684271657",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "contact@stylecraft.fr",
  address: {
    street: process.env.NEXT_PUBLIC_ADDRESS_STREET ?? "12 Rue du Faubourg Saint-Honoré",
    city: process.env.NEXT_PUBLIC_ADDRESS_CITY ?? "Paris",
    zip: process.env.NEXT_PUBLIC_ADDRESS_ZIP ?? "75008",
    country: process.env.NEXT_PUBLIC_ADDRESS_COUNTRY ?? "FR",
  },
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM ?? "https://instagram.com/stylecraft",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK ?? "https://facebook.com/stylecraft",
    pinterest: process.env.NEXT_PUBLIC_PINTEREST ?? "https://pinterest.com/stylecraft",
  },
  hours: [
    { day: "Lundi – Vendredi", value: "10h – 19h" },
    { day: "Samedi", value: "10h – 18h" },
    { day: "Dimanche", value: "Sur rendez-vous" },
  ],
};
