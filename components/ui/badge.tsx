import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-widest transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-charcoal-950 text-cream",
        gold: "border-transparent bg-gold/15 text-gold-700",
        outline: "border-charcoal-300 text-charcoal-900 bg-transparent",
        cream: "border-transparent bg-cream-100 text-charcoal-900",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
