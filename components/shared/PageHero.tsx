"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
}

export default function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal-950 pt-32 pb-24 sm:pt-44 sm:pb-32">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/85 via-charcoal-950/60 to-charcoal-950" />

      <div className="relative container-wide">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          {eyebrow && <p className="eyebrow text-gold-300 mb-5">{eyebrow}</p>}
          <h1 className="font-display text-cream text-5xl sm:text-7xl leading-[1.05] text-balance">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-cream/70 text-base sm:text-lg leading-relaxed">
              {description}
            </p>
          )}
          <div className="mt-8 h-px w-16 bg-gold" />
        </motion.div>
      </div>
    </section>
  );
}
