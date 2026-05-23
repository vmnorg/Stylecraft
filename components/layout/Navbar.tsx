"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Galerie" },
  { href: "/about", label: "Atelier" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<"FR" | "EN">("FR");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          transparent
            ? "bg-transparent border-b border-transparent"
            : "bg-background/85 backdrop-blur-md border-b border-border shadow-sm"
        )}
      >
        <div className="container-wide flex h-20 items-center justify-between">
          <Link
            href="/"
            className="flex items-center transition-opacity hover:opacity-90"
            aria-label="StyleCraft — Accueil"
          >
            <Image
              src="/logo.png"
              alt="StyleCraft"
              width={946}
              height={809}
              priority
              className={cn(
                "h-14 w-auto transition-all",
                transparent && "brightness-0 invert"
              )}
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-10" aria-label="Navigation principale">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative text-xs uppercase tracking-widest font-medium transition-colors",
                    transparent
                      ? "text-cream/85 hover:text-cream"
                      : "text-charcoal-700 hover:text-charcoal-950",
                    active && (transparent ? "text-cream" : "text-charcoal-950")
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-px bg-gold"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => setLang((l) => (l === "FR" ? "EN" : "FR"))}
              className={cn(
                "text-xs uppercase tracking-widest font-medium border-l pl-4",
                transparent
                  ? "text-cream/85 hover:text-cream border-cream/30"
                  : "text-charcoal-700 hover:text-charcoal-950 border-border"
              )}
              aria-label="Changer la langue"
            >
              {lang} <span className="text-gold">/</span> {lang === "FR" ? "EN" : "FR"}
            </button>
            <Button
              variant={transparent ? "gold" : "default"}
              size="sm"
              asChild
            >
              <Link href="/booking">Réserver</Link>
            </Button>
          </div>

          <button
            type="button"
            className={cn(
              "lg:hidden inline-flex items-center justify-center rounded-sm p-2 transition-colors",
              transparent ? "text-cream" : "text-charcoal-950"
            )}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-charcoal-950 lg:hidden"
          >
            <div className="flex h-full flex-col px-6 pt-28 pb-12">
              <nav className="flex flex-col gap-2" aria-label="Navigation mobile">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "block py-4 font-display text-4xl text-cream border-b border-cream/10 transition-colors hover:text-gold",
                        pathname === item.href && "text-gold"
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-4">
                <button
                  onClick={() => setLang((l) => (l === "FR" ? "EN" : "FR"))}
                  className="text-xs uppercase tracking-widest font-medium text-cream/70 self-start"
                >
                  Langue: {lang}
                </button>
                <Button variant="gold" size="lg" asChild>
                  <Link href="/booking">Réserver un rendez-vous</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
