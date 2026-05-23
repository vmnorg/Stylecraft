"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { processSteps } from "@/lib/data";

export default function Process() {
  return (
    <section
      id="process"
      className="relative py-24 sm:py-32 bg-charcoal-950 text-cream overflow-hidden"
    >
      <div className="absolute inset-0 bg-grain opacity-20" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative container-wide">
        <SectionHeading
          eyebrow="Notre processus"
          title="Six étapes, une seule promesse"
          description="Un parcours pensé pour faire de votre première venue à la livraison un moment habité."
          light
        />

        <div className="mt-20 relative">
          <div
            className="hidden md:block absolute left-0 right-0 top-[60px] h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
            aria-hidden
          />

          <ol className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, i) => (
              <motion.li
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="relative"
              >
                <div className="relative inline-flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-gold/15 blur-md" />
                  <div className="relative grid h-[120px] w-[120px] place-items-center rounded-full border border-gold/40 bg-charcoal-900">
                    <div className="text-center">
                      <div className="text-[10px] uppercase tracking-widest text-gold-300">
                        Étape
                      </div>
                      <div className="font-display text-4xl text-cream leading-none mt-1">
                        {String(step.step).padStart(2, "0")}
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="mt-7 font-display text-2xl text-cream">{step.title}</h3>
                <p className="mt-2 text-[10px] uppercase tracking-widest text-gold-300">
                  {step.duration}
                </p>
                <p className="mt-4 text-sm text-cream/65 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
