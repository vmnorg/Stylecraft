"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((i) => (i + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(t);
  }, []);

  const current = testimonials[active];

  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Ils ont vécu l'expérience"
          title="La parole à nos client·e·s"
        />

        <div className="mt-16 max-w-3xl mx-auto text-center">
          <Quote className="h-10 w-10 text-gold mx-auto" strokeWidth={1} />

          <div className="mt-8 min-h-[220px] sm:min-h-[180px] relative">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.6 }}
                className="font-display text-2xl sm:text-3xl text-charcoal-950 leading-relaxed text-balance italic"
              >
                « {current.quote} »
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + "-meta"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-8 flex flex-col items-center gap-3"
            >
              <div className="flex gap-0.5" aria-label={`${current.rating} étoiles sur 5`}>
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-gold/40">
                <Image src={current.image} alt={current.name} fill sizes="56px" className="object-cover" />
              </div>
              <div>
                <div className="font-medium text-charcoal-950">{current.name}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                  {current.role}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex justify-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                aria-label={`Témoignage ${i + 1}`}
                className={`h-1 rounded-full transition-all ${
                  i === active ? "w-8 bg-gold" : "w-4 bg-charcoal-200 hover:bg-charcoal-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
