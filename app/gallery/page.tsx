import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import GalleryGrid from "@/components/sections/GalleryGrid";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Galerie",
  description:
    "Découvrez une sélection de costumes, vestes et tenues sur-mesure réalisés dans notre atelier parisien.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Chaque pièce, une histoire"
        description="Une sélection vivante de nos réalisations. Filtrez par occasion, ouvrez les images pour les détails — et inspirez-vous."
        image="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=2000&q=80"
      />
      <GalleryGrid />
      <CTA />
    </>
  );
}
