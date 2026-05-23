import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { services, fabrics, customizationOptions } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services sur-mesure",
  description:
    "Costumes de mariage, tenues d'événement, cérémonies traditionnelles et vestiaire quotidien — découvrez tous nos services de tailleur à Agadir.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title="Quatre univers, un même savoir-faire"
        description="Du costume d'un soir au vestiaire de toute une vie, chaque pièce est conçue pour vous accompagner."
        image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=2000&q=80"
      />

      {/* Service detail blocks */}
      <section className="py-24 sm:py-32 bg-background">
        <div className="container-wide space-y-28 sm:space-y-36">
          {services.map((service, i) => (
            <article
              key={service.id}
              id={service.slug}
              className={`grid lg:grid-cols-12 gap-10 lg:gap-16 items-center scroll-mt-28 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="lg:col-span-7 relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden rounded-md">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(min-width:1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-5">
                <Badge variant="gold">{service.category}</Badge>
                <h2 className="mt-5 font-display text-4xl sm:text-5xl text-charcoal-950 leading-tight">
                  {service.title}
                </h2>
                <p className="mt-5 text-muted-foreground leading-relaxed text-lg">
                  {service.description}
                </p>
                <ul className="mt-8 grid sm:grid-cols-2 gap-3">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm text-charcoal-900">
                      <Check className="h-4 w-4 mt-0.5 shrink-0 text-gold" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      À partir de
                    </p>
                    <p className="font-display text-3xl text-charcoal-950 mt-1">
                      {formatPrice(service.startingPrice)}
                    </p>
                  </div>
                  <Button asChild>
                    <Link href="/booking">
                      Démarrer le projet <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Fabrics showcase */}
      <section className="py-24 sm:py-32 bg-cream-50">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Nos étoffes"
            title="Plus de 200 tissus, choisis un à un"
            description="Des plus grandes maisons italiennes aux ateliers français : nous sélectionnons chaque pièce pour sa main, son tombé et sa durabilité."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {fabrics.map((fabric) => (
              <div key={fabric.id} className="group">
                <div className="relative aspect-square overflow-hidden rounded-md bg-charcoal-100">
                  <Image
                    src={fabric.image}
                    alt={fabric.name}
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-5">
                  <p className="eyebrow">{fabric.origin}</p>
                  <h3 className="mt-2 font-display text-xl text-charcoal-950">{fabric.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {fabric.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customization */}
      <section className="py-24 sm:py-32 bg-background">
        <div className="container-wide grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Personnalisation"
              title="Chaque détail compte"
              description="Du col aux boutons, de la doublure au monogramme — chaque vêtement reflète qui vous êtes."
              align="left"
            />
            <div className="mt-10 relative aspect-[4/5] overflow-hidden rounded-md">
              <Image
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80"
                alt="Détail d'un costume sur-mesure"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <Accordion type="single" collapsible defaultValue="Cols" className="w-full">
              {customizationOptions.map((opt) => (
                <AccordionItem key={opt.name} value={opt.name}>
                  <AccordionTrigger>{opt.name}</AccordionTrigger>
                  <AccordionContent>
                    <ul className="grid sm:grid-cols-2 gap-2.5">
                      {opt.options.map((o) => (
                        <li key={o} className="flex items-start gap-2 text-charcoal-900">
                          <span className="mt-2 h-1 w-1 rounded-full bg-gold shrink-0" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal-950 text-cream">
        <div className="container-wide py-20 text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-cream">
            Un projet en tête ?
          </h2>
          <p className="mt-4 text-cream/65 max-w-xl mx-auto">
            Parlons-en autour d'un café, dans l'atelier. C'est gratuit, et toujours inspirant.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Button variant="gold" size="lg" asChild>
              <Link href="/booking">Réserver un rendez-vous</Link>
            </Button>
            <Button variant="outlineWhite" size="lg" asChild>
              <Link href="/contact">Nous écrire</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
