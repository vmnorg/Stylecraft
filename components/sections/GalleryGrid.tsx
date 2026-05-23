"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Expand } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { galleryItems } from "@/lib/data";
import type { GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

const categories = ["Tout", "Mariage", "Décontracté", "Formel", "Traditionnel"] as const;

export default function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("Tout");
  const [open, setOpen] = useState<GalleryItem | null>(null);

  const filtered = useMemo(
    () => (filter === "Tout" ? galleryItems : galleryItems.filter((g) => g.category === filter)),
    [filter]
  );

  return (
    <section className="py-20 sm:py-24 bg-background">
      <div className="container-wide">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "rounded-full px-5 py-2.5 text-xs uppercase tracking-widest font-medium transition-all border",
                filter === c
                  ? "bg-charcoal-950 text-cream border-charcoal-950"
                  : "bg-transparent text-charcoal-700 border-charcoal-200 hover:border-charcoal-950 hover:text-charcoal-950"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 [&>*]:mb-4"
        >
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: (i % 8) * 0.05 }}
                onClick={() => setOpen(item)}
                aria-label={`Ouvrir ${item.title}`}
                className="group relative block w-full overflow-hidden rounded-md break-inside-avoid bg-charcoal-100"
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover ease-out group-hover:scale-110 [transition:transform_1200ms]"
                />
                <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/50 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-end p-5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <div className="flex items-center justify-between w-full text-cream text-left">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gold-300">
                        {item.category}
                      </p>
                      <p className="font-display text-lg mt-1">{item.title}</p>
                    </div>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-cream/15 backdrop-blur-sm">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="border-none bg-transparent shadow-none p-0 sm:p-0">
          {open && (
            <div className="space-y-4">
              <div
                className="relative w-full max-h-[85vh] overflow-hidden rounded-md bg-charcoal-900"
                style={{ aspectRatio: `${open.width} / ${open.height}` }}
              >
                <Image
                  src={open.image}
                  alt={open.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <div className="text-center text-cream">
                <DialogTitle className="font-display text-2xl">{open.title}</DialogTitle>
                <DialogDescription className="mt-1">
                  {open.category}
                  {open.description ? ` — ${open.description}` : ""}
                </DialogDescription>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
