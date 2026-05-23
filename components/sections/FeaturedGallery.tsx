"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { galleryItems } from "@/lib/data";

const featured = galleryItems.slice(0, 6);

export default function FeaturedGallery() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i === 0 ? featured.length - 1 : i - 1));
  const next = () => setActive((i) => (i === featured.length - 1 ? 0 : i + 1));

  const current = featured[active];

  return (
    <section className="py-24 sm:py-32 bg-cream-50 overflow-hidden">
      <div className="container-wide">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Portfolio"
            title="Pièces récentes de l'atelier"
            description="Une sélection de nos réalisations — chaque silhouette est unique, comme la personne qui l'a portée."
            align="left"
            className="lg:max-w-2xl"
          />
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              aria-label="Précédent"
              className="grid h-12 w-12 place-items-center rounded-full border border-charcoal-200 text-charcoal-900 hover:bg-charcoal-950 hover:text-cream hover:border-charcoal-950 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={next}
              aria-label="Suivant"
              className="grid h-12 w-12 place-items-center rounded-full border border-charcoal-200 text-charcoal-900 hover:bg-charcoal-950 hover:text-cream hover:border-charcoal-950 transition-colors"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-center">
          <div className="lg:col-span-7 relative aspect-[4/5] sm:aspect-[16/10] overflow-hidden rounded-md bg-charcoal-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  sizes="(min-width:1024px) 60vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-4 left-4 flex gap-1">
              {featured.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Voir la pièce ${i + 1}`}
                  className={`h-1 rounded-full transition-all ${
                    i === active ? "w-8 bg-gold" : "w-4 bg-cream/60"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5 }}
              >
                <p className="eyebrow">{current.category}</p>
                <h3 className="mt-3 font-display text-4xl text-charcoal-950">
                  {current.title}
                </h3>
                {current.description && (
                  <p className="mt-5 text-muted-foreground leading-relaxed">
                    {current.description}
                  </p>
                )}
                <div className="mt-8 grid grid-cols-3 gap-2">
                  {featured.map((item, i) => (
                    <button
                      key={item.id}
                      onClick={() => setActive(i)}
                      aria-label={item.title}
                      className={`relative aspect-square overflow-hidden rounded-sm border-2 transition-all ${
                        i === active
                          ? "border-gold"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image src={item.image} alt="" fill sizes="120px" className="object-cover" />
                    </button>
                  ))}
                </div>
                <div className="mt-10">
                  <Button variant="outline" asChild>
                    <Link href="/gallery">Voir la galerie complète</Link>
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
