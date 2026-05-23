"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-end overflow-hidden bg-charcoal-950"
      aria-label="Présentation StyleCraft"
    >
      <Image
        src="https://images.unsplash.com/photo-1593030103066-0093718efeb9?auto=format&fit=crop&w=2400&q=80"
        alt="Maître tailleur travaillant un costume sur-mesure"
        fill
        priority
        sizes="100vw"
        className="object-cover scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/70 via-charcoal-950/40 to-charcoal-950/95" />
      <div className="absolute inset-0 bg-grain opacity-30 mix-blend-overlay" />

      <div className="relative z-10 container-wide pb-24 pt-40 sm:pb-32 sm:pt-48">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow text-gold-300 mb-6"
          >
            Atelier de tailleur — Agadir depuis 2025
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-cream leading-[1.02] text-balance text-[clamp(2.75rem,7vw,5.5rem)]"
          >
            Le vêtement
            <span className="block italic text-gold-300">qui vous ressemble.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-7 max-w-xl text-base sm:text-lg text-cream/75 leading-relaxed"
          >
            Costumes de mariage, tenues d'événement, vestiaire quotidien — chaque pièce
            est dessinée, coupée et cousue à la main dans notre atelier parisien.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button variant="gold" size="lg" asChild>
              <Link href="/booking">
                Réserver un essayage
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outlineWhite" size="lg" asChild>
              <Link href="/gallery">Voir la galerie</Link>
            </Button>
          </motion.div>
        </div>

        <motion.a
          href="#trust"
          aria-label="Faire défiler"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="hidden sm:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-cream/60 hover:text-gold transition-colors"
        >
          <span className="text-[10px] uppercase tracking-widest">Découvrir</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
