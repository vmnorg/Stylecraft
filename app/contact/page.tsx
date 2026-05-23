import type { Metadata } from "next";
import { Mail, MapPin, Phone, MessageCircle, Instagram, Facebook, Clock } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import { siteConfig } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Une question, un projet ? Contactez l'atelier StyleCraft à Agadir — par téléphone, e-mail, WhatsApp ou directement sur place.",
};

export default function ContactPage() {
  const mapsQuery = encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.zip} ${siteConfig.address.city}`
  );
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}`;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Écrivez-nous, passez nous voir"
        description="Le canal qui vous arrange — nous répondons en moins de 24 heures, du lundi au samedi."
        image="https://images.unsplash.com/photo-1521336575822-6da63fb45455?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="py-20 sm:py-28 bg-background">
        <div className="container-wide grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="eyebrow">Nous joindre</p>
              <h2 className="mt-4 font-display text-3xl text-charcoal-950">
                Plusieurs façons d'engager la conversation.
              </h2>
            </div>

            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-cream-100 text-gold">
                  <MapPin className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Atelier</p>
                  <p className="mt-1 text-charcoal-950">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.zip} {siteConfig.address.city}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-cream-100 text-gold">
                  <Phone className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Téléphone</p>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="mt-1 block text-charcoal-950 hover:text-gold transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-cream-100 text-gold">
                  <Mail className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">E-mail</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1 block text-charcoal-950 hover:text-gold transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                  <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-charcoal-950 hover:text-gold transition-colors"
                  >
                    Discutez avec nous instantanément
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-cream-100 text-gold">
                  <Clock className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Horaires</p>
                  <ul className="mt-2 space-y-1 text-sm text-charcoal-900">
                    {siteConfig.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-6">
                        <span>{h.day}</span>
                        <span className="text-muted-foreground">{h.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>

            <div className="flex gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full border border-border text-charcoal-700 hover:bg-charcoal-950 hover:text-cream hover:border-charcoal-950 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-11 w-11 place-items-center rounded-full border border-border text-charcoal-700 hover:bg-charcoal-950 hover:text-cream hover:border-charcoal-950 transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-md border border-border bg-cream-50 p-6 sm:p-10">
              <h3 className="font-display text-2xl text-charcoal-950">Envoyer un message</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Pour un rendez-vous, préférez le formulaire dédié.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-cream-100" aria-label="Localisation">
        <div className="relative h-[420px] w-full">
          <iframe
            title="Carte de l'atelier StyleCraft"
            src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
            className="absolute inset-0 h-full w-full grayscale-[40%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
