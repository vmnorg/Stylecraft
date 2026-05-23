"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().min(2, "Nom requis"),
  email: z.string().email("Adresse e-mail invalide"),
  subject: z.string().min(2, "Sujet requis"),
  message: z.string().min(10, "Votre message est trop court"),
});

type FormValues = z.infer<typeof schema>;

export default function ContactForm() {
  const { register, handleSubmit, formState, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
  });

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 900));
    console.log("[contact] submission:", data);
    toast.success("Message envoyé. Nous revenons vers vous très vite.");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="name" className="mb-2 block">Nom complet</Label>
          <Input id="name" {...register("name")} />
          {formState.errors.name && (
            <p className="mt-1 text-xs text-destructive">{formState.errors.name.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="email" className="mb-2 block">E-mail</Label>
          <Input id="email" type="email" {...register("email")} />
          {formState.errors.email && (
            <p className="mt-1 text-xs text-destructive">{formState.errors.email.message}</p>
          )}
        </div>
      </div>
      <div>
        <Label htmlFor="subject" className="mb-2 block">Sujet</Label>
        <Input id="subject" placeholder="Demande de devis, retouches…" {...register("subject")} />
        {formState.errors.subject && (
          <p className="mt-1 text-xs text-destructive">{formState.errors.subject.message}</p>
        )}
      </div>
      <div>
        <Label htmlFor="message" className="mb-2 block">Message</Label>
        <Textarea id="message" rows={6} placeholder="Dites-nous tout…" {...register("message")} />
        {formState.errors.message && (
          <p className="mt-1 text-xs text-destructive">{formState.errors.message.message}</p>
        )}
      </div>
      <Button type="submit" variant="default" size="lg" disabled={formState.isSubmitting}>
        <Send className="h-4 w-4" />
        {formState.isSubmitting ? "Envoi…" : "Envoyer le message"}
      </Button>
    </form>
  );
}
