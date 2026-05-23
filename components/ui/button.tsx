import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-charcoal-950 text-cream hover:bg-charcoal-900 shadow-sm hover:shadow-md",
        gold:
          "bg-gold text-charcoal-950 hover:bg-gold-600 hover:text-cream shadow-sm hover:shadow-lg",
        outline:
          "border border-charcoal-950 text-charcoal-950 bg-transparent hover:bg-charcoal-950 hover:text-cream",
        outlineGold:
          "border border-gold text-gold bg-transparent hover:bg-gold hover:text-charcoal-950",
        outlineWhite:
          "border border-cream/70 text-cream bg-transparent hover:bg-cream hover:text-charcoal-950",
        ghost: "hover:bg-cream text-charcoal-900",
        link: "text-charcoal-950 underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-12 px-7 text-sm uppercase tracking-widest",
        sm: "h-10 px-5 text-xs uppercase tracking-widest",
        lg: "h-14 px-9 text-sm uppercase tracking-widest",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
