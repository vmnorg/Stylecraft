"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow mb-4", light && "text-gold-300")}>{eyebrow}</p>
      )}
      <h2
        className={cn(
          "font-display text-4xl sm:text-5xl leading-[1.1] text-balance",
          light ? "text-cream" : "text-charcoal-950"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base sm:text-lg leading-relaxed",
            light ? "text-cream/70" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
      {align === "center" && (
        <div className={cn("mt-8 h-px w-12 mx-auto", light ? "bg-gold-300" : "bg-gold")} />
      )}
    </motion.div>
  );
}
