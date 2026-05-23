"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";

export default function TrustBar() {
  return (
    <section
      id="trust"
      className="bg-cream-100 border-y border-cream-200"
      aria-label="Chiffres clés"
    >
      <div className="container-wide py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="text-center lg:text-left lg:border-l lg:border-cream-300 lg:first:border-l-0 lg:pl-6 lg:first:pl-0"
            >
              <div className="font-display text-4xl sm:text-5xl text-charcoal-950 leading-none">
                {s.value}
              </div>
              <div className="mt-3 text-[11px] uppercase tracking-widest text-charcoal-500">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
