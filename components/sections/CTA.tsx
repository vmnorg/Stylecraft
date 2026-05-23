"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal-950">
      <Image
        src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=2200&q=80"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-charcoal-950 via-charcoal-950/85 to-charcoal-950/40" />

      <div className="relative container-wide py-24 sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="eyebrow text-gold-300 mb-5">Le premier pas</p>
          <h2 className="font-display text-cream text-4xl sm:text-6xl leading-[1.05] text-balance">
            Et si votre prochain vêtement
            <span className="block italic text-gold-300">était fait pour vous ?</span>
          </h2>
          <p className="mt-6 max-w-xl text-cream/70 text-lg leading-relaxed">
            La consultation est gratuite et sans engagement. Venez nous rencontrer dans l'atelier
            — repartez avec un projet et un sourire.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="gold" size="lg" asChild>
              <Link href="/booking">
                <Calendar className="h-4 w-4" />
                Réserver un rendez-vous
              </Link>
            </Button>
            <Button variant="outlineWhite" size="lg" asChild>
              <Link href="/contact">
                <MessageCircle className="h-4 w-4" />
                Poser une question
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
