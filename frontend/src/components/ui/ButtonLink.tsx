import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cx } from "@/utils/cx";

export type ButtonVariant = "primary" | "outline";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-caps text-[0.72rem] uppercase tracking-[0.18em] transition-[background-color,color,border-color,transform,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa active:scale-95";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-cocoa text-paper shadow-paper hover:bg-sage-deep hover:shadow-lift",
  outline: "border border-cocoa/35 text-cocoa hover:border-cocoa hover:bg-cocoa/5",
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
