"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ArrowLeft, ArrowRight, Calendar, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const schema = z.object({
  service: z.string().min(1, "Choisissez un service"),
  date: z.string().min(1, "Sélectionnez une date"),
  time: z.string().min(1, "Sélectionnez un créneau"),
  location: z.enum(["atelier", "domicile"]),
  firstName: z.string().min(2, "Prénom requis"),
  lastName: z.string().min(2, "Nom requis"),
  email: z.string().email("Adresse e-mail invalide"),
  phone: z.string().min(8, "Téléphone requis"),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const timeSlots = ["10:00", "11:30", "14:00", "15:30", "17:00", "18:30"];

const steps = [
  { num: 1, label: "Service" },
  { num: 2, label: "Date & heure" },
  { num: 3, label: "Coordonnées" },
  { num: 4, label: "Confirmation" },
];

function getUpcomingDates(count: number) {
  const dates: { iso: string; weekday: string; day: number; month: string }[] = [];
  const today = new Date();
  let added = 0;
  let i = 1;
  while (added < count) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() !== 0) {
      dates.push({
        iso: d.toISOString().slice(0, 10),
        weekday: d.toLocaleDateString("fr-FR", { weekday: "short" }),
        day: d.getDate(),
        month: d.toLocaleDateString("fr-FR", { month: "short" }),
      });
      added++;
    }
    i++;
  }
  return dates;
}

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const dates = getUpcomingDates(10);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      service: "",
      date: "",
      time: "",
      location: "atelier",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      notes: "",
    },
    mode: "onTouched",
  });

  const { register, watch, setValue, formState, trigger, handleSubmit, getValues } = form;
  const values = watch();

  const next = async () => {
    let valid = true;
    if (step === 1) valid = await trigger("service");
    if (step === 2) valid = await trigger(["date", "time", "location"]);
    if (step === 3) valid = await trigger(["firstName", "lastName", "email", "phone"]);
    if (valid) setStep((s) => Math.min(4, s + 1));
  };
  const back = () => setStep((s) => Math.max(1, s - 1));

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 1000));
    console.log("[booking] submission:", data);
    setSubmitted(true);
    toast.success("Rendez-vous demandé. Nous vous confirmons sous 24 h.");
  };

  const selectedService = services.find((s) => s.id === values.service);
  const selectedDate = dates.find((d) => d.iso === values.date);

  return (
    <section className="py-20 sm:py-28 bg-cream-50">
      <div className="container-narrow">
        {/* Stepper */}
        <ol className="mb-12 flex items-center gap-2 sm:gap-4 overflow-x-auto pb-2">
          {steps.map((s, i) => (
            <li key={s.num} className="flex items-center gap-2 sm:gap-4 shrink-0">
              <div
                className={cn(
                  "flex items-center gap-3 transition-colors",
                  step >= s.num ? "text-charcoal-950" : "text-charcoal-400"
                )}
              >
                <span
                  className={cn(
                    "grid h-9 w-9 place-items-center rounded-full text-xs font-medium border transition-colors",
                    step > s.num
                      ? "bg-gold border-gold text-charcoal-950"
                      : step === s.num
                      ? "bg-charcoal-950 border-charcoal-950 text-cream"
                      : "border-charcoal-200 text-charcoal-400"
                  )}
                >
                  {step > s.num ? <Check className="h-4 w-4" /> : s.num}
                </span>
                <span className="hidden sm:inline text-xs uppercase tracking-widest font-medium">
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={cn("h-px w-6 sm:w-10", step > s.num ? "bg-gold" : "bg-charcoal-200")} />
              )}
            </li>
          ))}
        </ol>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-md border border-border bg-background p-6 sm:p-10 shadow-sm"
        >
          <AnimatePresence mode="wait">
            {!submitted && step === 1 && (
              <motion.div
                key="s1"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="font-display text-3xl text-charcoal-950">
                  Pour quel projet venez-vous nous voir ?
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Le choix peut évoluer pendant la consultation — pas d'inquiétude.
                </p>
                <div className="mt-8 grid sm:grid-cols-2 gap-4">
                  {services.map((s) => {
                    const active = values.service === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setValue("service", s.id, { shouldValidate: true })}
                        className={cn(
                          "text-left p-5 rounded-md border-2 transition-all",
                          active
                            ? "border-gold bg-cream-50"
                            : "border-border hover:border-charcoal-300"
                        )}
                      >
                        <div className="flex items-start justify-between">
                          <p className="eyebrow">{s.category}</p>
                          {active && (
                            <span className="grid h-5 w-5 place-items-center rounded-full bg-gold text-charcoal-950">
                              <Check className="h-3 w-3" />
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 font-display text-xl text-charcoal-950">
                          {s.title}
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                          {s.shortDescription}
                        </p>
                      </button>
                    );
                  })}
                </div>
                {formState.errors.service && (
                  <p className="mt-3 text-sm text-destructive">{formState.errors.service.message}</p>
                )}
              </motion.div>
            )}

            {!submitted && step === 2 && (
              <motion.div
                key="s2"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="font-display text-3xl text-charcoal-950">Choisissez une date</h2>
                <p className="mt-2 text-muted-foreground">
                  La première consultation dure environ 45 minutes.
                </p>

                <div className="mt-8">
                  <Label className="mb-3 block">Date</Label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {dates.map((d) => {
                      const active = values.date === d.iso;
                      return (
                        <button
                          key={d.iso}
                          type="button"
                          onClick={() => setValue("date", d.iso, { shouldValidate: true })}
                          className={cn(
                            "rounded-md border p-3 text-center transition-all",
                            active
                              ? "border-gold bg-charcoal-950 text-cream"
                              : "border-border hover:border-charcoal-400"
                          )}
                        >
                          <div className="text-[10px] uppercase tracking-widest">{d.weekday}</div>
                          <div className="font-display text-2xl mt-1">{d.day}</div>
                          <div className="text-[10px] uppercase tracking-widest">{d.month}</div>
                        </button>
                      );
                    })}
                  </div>
                  {formState.errors.date && (
                    <p className="mt-2 text-sm text-destructive">{formState.errors.date.message}</p>
                  )}
                </div>

                <div className="mt-8">
                  <Label className="mb-3 block">Créneau</Label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {timeSlots.map((t) => {
                      const active = values.time === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setValue("time", t, { shouldValidate: true })}
                          className={cn(
                            "rounded-md border py-3 text-sm font-medium transition-all",
                            active
                              ? "border-gold bg-charcoal-950 text-cream"
                              : "border-border hover:border-charcoal-400 text-charcoal-900"
                          )}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                  {formState.errors.time && (
                    <p className="mt-2 text-sm text-destructive">{formState.errors.time.message}</p>
                  )}
                </div>

                <div className="mt-8">
                  <Label className="mb-3 block">Lieu</Label>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      { v: "atelier", t: "En atelier", d: "Paris 8e — 12 Rue du Faubourg Saint-Honoré" },
                      { v: "domicile", t: "À domicile", d: "Paris & Île-de-France (+ 80 €)" },
                    ].map((o) => {
                      const active = values.location === o.v;
                      return (
                        <button
                          key={o.v}
                          type="button"
                          onClick={() =>
                            setValue("location", o.v as FormValues["location"], {
                              shouldValidate: true,
                            })
                          }
                          className={cn(
                            "text-left p-5 rounded-md border-2 transition-all",
                            active ? "border-gold bg-cream-50" : "border-border hover:border-charcoal-300"
                          )}
                        >
                          <div className="font-medium text-charcoal-950">{o.t}</div>
                          <div className="mt-1 text-sm text-muted-foreground">{o.d}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {!submitted && step === 3 && (
              <motion.div
                key="s3"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="font-display text-3xl text-charcoal-950">Vos coordonnées</h2>
                <p className="mt-2 text-muted-foreground">
                  Nous vous confirmerons le rendez-vous par e-mail et SMS.
                </p>
                <div className="mt-8 grid sm:grid-cols-2 gap-5">
                  <div>
                    <Label htmlFor="firstName" className="mb-2 block">Prénom</Label>
                    <Input id="firstName" {...register("firstName")} />
                    {formState.errors.firstName && (
                      <p className="mt-1 text-xs text-destructive">{formState.errors.firstName.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="mb-2 block">Nom</Label>
                    <Input id="lastName" {...register("lastName")} />
                    {formState.errors.lastName && (
                      <p className="mt-1 text-xs text-destructive">{formState.errors.lastName.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email" className="mb-2 block">E-mail</Label>
                    <Input id="email" type="email" {...register("email")} />
                    {formState.errors.email && (
                      <p className="mt-1 text-xs text-destructive">{formState.errors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="phone" className="mb-2 block">Téléphone</Label>
                    <Input id="phone" type="tel" {...register("phone")} />
                    {formState.errors.phone && (
                      <p className="mt-1 text-xs text-destructive">{formState.errors.phone.message}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="notes" className="mb-2 block">Notes (facultatif)</Label>
                    <Textarea
                      id="notes"
                      placeholder="Date d'événement, contraintes particulières, inspirations…"
                      {...register("notes")}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {!submitted && step === 4 && (
              <motion.div
                key="s4"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="font-display text-3xl text-charcoal-950">Récapitulatif</h2>
                <p className="mt-2 text-muted-foreground">
                  Vérifiez les détails avant de confirmer votre demande.
                </p>
                <dl className="mt-8 divide-y divide-border rounded-md border border-border">
                  {[
                    { k: "Service", v: selectedService?.title ?? "—" },
                    { k: "Date", v: selectedDate ? `${selectedDate.weekday} ${selectedDate.day} ${selectedDate.month}` : "—" },
                    { k: "Heure", v: values.time || "—" },
                    { k: "Lieu", v: values.location === "atelier" ? "En atelier (Paris 8e)" : "À domicile" },
                    { k: "Nom", v: `${values.firstName} ${values.lastName}`.trim() || "—" },
                    { k: "Contact", v: [values.email, values.phone].filter(Boolean).join(" — ") || "—" },
                  ].map((row) => (
                    <div key={row.k} className="grid grid-cols-3 gap-4 px-5 py-4">
                      <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                        {row.k}
                      </dt>
                      <dd className="col-span-2 text-sm text-charcoal-900">{row.v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-xs text-muted-foreground">
                  En confirmant, vous acceptez d'être contacté·e par e-mail. Nous ne partageons
                  jamais vos informations.
                </p>
              </motion.div>
            )}

            {submitted && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center py-10"
              >
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold/15 text-gold">
                  <Sparkles className="h-7 w-7" />
                </div>
                <h2 className="mt-6 font-display text-3xl text-charcoal-950">
                  Demande envoyée
                </h2>
                <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                  Merci {getValues("firstName")} ! Vous recevez un e-mail de confirmation dans
                  quelques minutes. Notre équipe revient vers vous sous 24 heures pour valider
                  votre créneau.
                </p>
                <div className="mt-8 flex justify-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setStep(1);
                      form.reset();
                    }}
                  >
                    Nouvelle demande
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!submitted && (
            <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
              <Button
                type="button"
                variant="ghost"
                onClick={back}
                disabled={step === 1}
                className={cn(step === 1 && "invisible")}
              >
                <ArrowLeft className="h-4 w-4" />
                Retour
              </Button>
              {step < 4 ? (
                <Button type="button" onClick={next}>
                  Continuer
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button type="submit" variant="gold" disabled={formState.isSubmitting}>
                  <Calendar className="h-4 w-4" />
                  {formState.isSubmitting ? "Envoi…" : "Confirmer la demande"}
                </Button>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
