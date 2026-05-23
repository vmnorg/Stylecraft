"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { pricingTiers } from "@/lib/data";
import { cn, formatPrice } from "@/lib/utils";

export default function Pricing() {
  return (
    <section className="py-24 sm:py-32 bg-cream-50">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Tarifs transparents"
          title="Trois formules, aucun supplément caché"
          description="Le prix indiqué comprend la consultation, la prise de mesures, les essayages et la livraison."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {pricingTiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={cn(
                "relative flex flex-col p-8 sm:p-10 rounded-md border transition-all",
                tier.highlighted
                  ? "bg-charcoal-950 text-cream border-charcoal-950 shadow-2xl lg:scale-105 lg:-my-2"
                  : "bg-background border-border hover:border-charcoal-300 shadow-sm"
              )}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-1 text-[10px] font-medium uppercase tracking-widest text-charcoal-950">
                  <Sparkles className="h-3 w-3" /> Plus choisie
                </div>
              )}
              <h3
                className={cn(
                  "font-display text-3xl",
                  tier.highlighted ? "text-cream" : "text-charcoal-950"
                )}
              >
                {tier.name}
              </h3>
              <p
                className={cn(
                  "mt-3 text-sm leading-relaxed",
                  tier.highlighted ? "text-cream/65" : "text-muted-foreground"
                )}
              >
                {tier.description}
              </p>

              <div className="mt-8 flex items-baseline gap-2">
                <span
                  className={cn(
                    "text-[10px] uppercase tracking-widest",
                    tier.highlighted ? "text-gold-300" : "text-gold"
                  )}
                >
                  Dès
                </span>
                <span
                  className={cn(
                    "font-display text-5xl",
                    tier.highlighted ? "text-cream" : "text-charcoal-950"
                  )}
                >
                  {formatPrice(tier.startingFrom)}
                </span>
              </div>

              <ul className="mt-8 space-y-3.5 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check
                      className={cn(
                        "h-4 w-4 mt-0.5 shrink-0",
                        tier.highlighted ? "text-gold-300" : "text-gold"
                      )}
                    />
                    <span className={tier.highlighted ? "text-cream/85" : "text-charcoal-900"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Button
                  variant={tier.highlighted ? "gold" : "outline"}
                  size="lg"
                  className="w-full"
                  asChild
                >
                  <Link href="/booking">Commencer</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-center text-xs uppercase tracking-widest text-muted-foreground">
          Paiement en 3 ou 4 fois sans frais — Possibilité de devis personnalisé
        </p>
      </div>
    </section>
  );
}
