"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { services } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-background">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Nos savoir-faire"
          title="Un sur-mesure pour chaque moment de vie"
          description="Du jour qui change tout aux gestes du quotidien — quatre formules pour vivre habillé."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-md bg-charcoal-950"
            >
              <Link
                href={`/services#${service.slug}`}
                className="block"
                aria-label={service.title}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover ease-out group-hover:scale-110 [transition:transform_1200ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-transparent" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gold-300 mb-2">
                        Dès {formatPrice(service.startingPrice)}
                      </p>
                      <h3 className="font-display text-2xl text-cream leading-tight">
                        {service.title}
                      </h3>
                    </div>
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cream/30 text-cream transition-all duration-500 group-hover:bg-gold group-hover:border-gold group-hover:text-charcoal-950 group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-cream/70 leading-relaxed max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {service.shortDescription}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
