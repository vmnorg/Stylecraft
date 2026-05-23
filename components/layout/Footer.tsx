"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/lib/utils";

const cols = [
  {
    title: "Maison",
    links: [
      { href: "/about", label: "L'atelier" },
      { href: "/services", label: "Services" },
      { href: "/gallery", label: "Galerie" },
      { href: "/booking", label: "Rendez-vous" },
    ],
  },
  {
    title: "Sur-mesure",
    links: [
      { href: "/services#mariage", label: "Mariage" },
      { href: "/services#evenement", label: "Événement" },
      { href: "/services#ceremonie", label: "Cérémonie" },
      { href: "/services#quotidien", label: "Quotidien" },
    ],
  },
  {
    title: "Aide",
    links: [
      { href: "/contact", label: "Nous contacter" },
      { href: "/about#process", label: "Notre processus" },
      { href: "/booking", label: "Premier rendez-vous" },
      { href: "/contact", label: "Retouches" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Adresse e-mail invalide.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setEmail("");
    toast.success("Merci ! Vous êtes inscrit à notre journal.");
  };

  return (
    <footer className="bg-charcoal-950 text-cream/80">
      <div className="container-wide py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center" aria-label="StyleCraft">
              <Image
                src="/logo.png"
                alt="StyleCraft"
                width={946}
                height={809}
                className="h-24 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/65">
              L'élégance d'un vêtement pensé pour vous, conçu dans notre atelier parisien.
              Le sur-mesure rendu accessible, sans compromis.
            </p>
            <form onSubmit={handleSubmit} className="mt-8 max-w-md">
              <label htmlFor="newsletter" className="text-xs uppercase tracking-widest text-gold-300">
                Notre journal
              </label>
              <div className="mt-3 flex gap-2">
                <Input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.fr"
                  className="bg-charcoal-900 border-charcoal-700 text-cream placeholder:text-cream/40"
                />
                <Button variant="gold" size="sm" type="submit" disabled={loading}>
                  {loading ? "..." : "S'inscrire"}
                </Button>
              </div>
              <p className="mt-2 text-xs text-cream/45">
                Inspirations, nouvelles collections, événements privés.
              </p>
            </form>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:col-span-7">
            {cols.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs uppercase tracking-widest text-gold-300 font-medium">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-cream/70 hover:text-cream transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 sm:col-span-3">
              <h3 className="text-xs uppercase tracking-widest text-gold-300 font-medium">
                L'atelier
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                <li className="flex items-start gap-3 text-sm text-cream/70">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-gold-300" />
                  <span>
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.zip} {siteConfig.address.city}
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-cream/70">
                  <Phone className="h-4 w-4 shrink-0 mt-0.5 text-gold-300" />
                  <a href={`tel:${siteConfig.phone}`} className="hover:text-cream">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-sm text-cream/70">
                  <Mail className="h-4 w-4 shrink-0 mt-0.5 text-gold-300" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-cream">
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between border-t border-cream/10 pt-8">
          <p className="text-xs text-cream/50">
            © {new Date().getFullYear()} StyleCraft. Tous droits réservés. Fait main à Agadir.
          </p>
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 hover:text-gold hover:border-gold transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 hover:text-gold hover:border-gold transition-colors"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.social.pinterest}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 hover:text-gold hover:border-gold transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M12 0C5.4 0 0 5.4 0 12c0 5.1 3.1 9.4 7.6 11.2-.1-.9-.2-2.4 0-3.4.2-.9 1.5-5.7 1.5-5.7s-.4-.8-.4-1.9c0-1.8 1-3.1 2.3-3.1 1.1 0 1.6.8 1.6 1.8 0 1.1-.7 2.7-1 4.2-.3 1.3.6 2.3 1.9 2.3 2.3 0 4-2.4 4-5.9 0-3.1-2.2-5.3-5.4-5.3-3.7 0-5.9 2.8-5.9 5.6 0 1.1.4 2.3.9 3 .1.1.1.2.1.3-.1.4-.3 1.3-.4 1.5 0 .2-.2.3-.4.2-1.5-.7-2.4-2.9-2.4-4.6 0-3.8 2.7-7.2 7.9-7.2 4.1 0 7.3 3 7.3 6.9 0 4.1-2.6 7.5-6.2 7.5-1.2 0-2.4-.6-2.8-1.4l-.8 2.9c-.3 1.1-1.1 2.5-1.6 3.4 1.2.4 2.5.6 3.8.6 6.6 0 12-5.4 12-12S18.6 0 12 0z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
