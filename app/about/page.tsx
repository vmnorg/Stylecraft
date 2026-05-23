import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import Process from "@/components/sections/Process";
import CTA from "@/components/sections/CTA";
import { Award, Hand, Leaf, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "L'atelier",
  description:
    "L'histoire, les valeurs et l'équipe de StyleCraft — un atelier parisien dédié au sur-mesure accessible.",
};

const team = [
  {
    name: "Ayoub Idihia",
    role: "Co-fondateur & maître tailleur",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Rania Idbouzin",
    role: "Co-fondatrice & directrice de création",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Inès Calvi",
    role: "Cheffe d'atelier",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Tarek Ziani",
    role: "Brodeur & finitions",
    image:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80",
  },
];

const values = [
  {
    icon: Hand,
    title: "Fait main",
    text: "Chaque pièce passe entre les mains d'un seul tailleur, du premier trait de craie à la dernière retouche.",
  },
  {
    icon: Leaf,
    title: "Durabilité",
    text: "Tissus naturels, circuits courts, et un service de retouches à vie. Le vêtement bien fait dure des décennies.",
  },
  {
    icon: Sparkles,
    title: "Accessibilité",
    text: "Le sur-mesure ne devrait pas être un privilège. Nous adaptons nos formules à chaque budget.",
  },
  {
    icon: Award,
    title: "Excellence",
    text: "Une obsession du détail et un respect absolu de la promesse faite à chaque client·e.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="L'atelier"
        title="Un atelier de quartier, une exigence d'autrefois"
        description="Depuis 2025, StyleCraft façonne dans son atelier d'Agadir des vêtements pensés pour durer — et pour ressembler à ceux qui les portent."
        image="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=2000&q=80"
      />

      {/* Story */}
      <section className="py-24 sm:py-32 bg-background">
        <div className="container-wide grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <Image
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=80"
                alt="Atelier StyleCraft à Agadir"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 sm:-right-8 hidden sm:block w-1/2 aspect-[3/4] overflow-hidden rounded-md shadow-2xl border-4 border-background">
              <Image
                src="https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=900&q=80"
                alt="Détail de couture main"
                fill
                sizes="25vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="eyebrow">Notre histoire</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl text-charcoal-950 leading-tight">
              D'une idée simple, un atelier vivant.
            </h2>
            <div className="mt-7 space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Tout commence en 2025, dans un atelier d'Agadir. Ayoub Idihia et
                Rania Idbouzin, formés aux meilleures écoles du tailleur sur-mesure,
                font un constat : la qualité d'un vêtement pensé pour soi est devenue hors de
                portée. Ils imaginent alors un atelier qui réconcilie excellence
                artisanale et tarifs justes.
              </p>
              <p>
                Aujourd'hui, StyleCraft accueille mariés du samedi, jeunes diplômés,
                dirigeants discrets et célébrants traditionnels — chacun reparti avec une pièce
                qui lui ressemble, pas une fois.
              </p>
              <p>
                Notre atelier reste à taille humaine. Vous y rencontrez le ou la maître tailleur
                qui réalisera votre vêtement. Vous y voyez les tissus, les fils, les boutonnières.
                Vous y trouvez un café et le temps qu'il faut.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 sm:py-32 bg-cream-50 border-y border-cream-200">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Ce qui nous guide"
            title="Quatre valeurs, jamais négociées"
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-md border border-border bg-background p-7 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold">
                  <v.icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 font-display text-xl text-charcoal-950">{v.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process (re-used) */}
      <Process />

      {/* Team */}
      <section className="py-24 sm:py-32 bg-background">
        <div className="container-wide">
          <SectionHeading
            eyebrow="L'équipe"
            title="Les mains derrière chaque pièce"
            description="Une petite équipe, choisie pour son talent et sa patience — c'est elle que vous rencontrez."
          />
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <figure key={member.name} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-charcoal-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent" />
                </div>
                <figcaption className="mt-5">
                  <div className="font-display text-xl text-charcoal-950">{member.name}</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                    {member.role}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
