import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cx } from "@/utils/cx";

export type ButtonVariant = "primary" | "outline";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-caps text-[0.7rem] uppercase tracking-[0.2em] transition-[filter,background-color,border-color,transform,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:scale-95";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-linear-to-r from-gold-dark via-gold to-gold-dark text-night shadow-glow hover:brightness-110 hover:shadow-[0_0_50px_-6px_rgb(201_164_92/0.7)]",
  outline: "border border-gold/70 text-forest hover:border-gold hover:bg-gold/10",
};

export function buttonClasses(variant: ButtonVariant = "primary", className?: string): string {
  return cx(base, variants[variant], className);
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  /** Opens in a new tab. */
  external?: boolean;
  children: ReactNode;
}

export function ButtonLink({ variant = "primary", external = false, className, children, ...props }: ButtonLinkProps) {
  return (
    <a
      className={buttonClasses(variant, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
