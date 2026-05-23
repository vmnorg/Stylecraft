import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import BookingForm from "@/components/sections/BookingForm";

export const metadata: Metadata = {
  title: "Réserver un rendez-vous",
  description:
    "Réservez votre première consultation gratuite dans notre atelier parisien ou à domicile. Sélectionnez votre date, votre service et confirmez en quelques clics.",
};

export default function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Prendre rendez-vous"
        title="Votre premier essayage commence ici"
        description="La consultation initiale est gratuite et sans engagement. Quatre étapes, deux minutes."
        image="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=2000&q=80"
      />
      <BookingForm />
    </>
  );
}
