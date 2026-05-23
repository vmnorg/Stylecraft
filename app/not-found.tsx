import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="min-h-screen grid place-items-center bg-cream-50 px-6">
      <div className="text-center max-w-lg">
        <p className="eyebrow">Erreur 404</p>
        <h1 className="mt-4 font-display text-6xl sm:text-7xl text-charcoal-950">
          Page introuvable
        </h1>
        <p className="mt-5 text-muted-foreground">
          La pièce que vous cherchez semble s'être égarée dans l'atelier. Revenons à l'accueil
          pour retrouver votre chemin.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild>
            <Link href="/">Retour à l'accueil</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/contact">Nous contacter</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
