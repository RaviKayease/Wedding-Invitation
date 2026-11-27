import type { ReactNode } from "react";
import type { SectionId } from "@/types/wedding";
import { cx } from "@/utils/cx";

const tones = {
  night: "bg-night text-ivory",
  forest: "bg-forest text-ivory",
  ivory: "bg-ivory text-ink",
} as const;

interface SectionProps {
  id: SectionId;
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}

/** Full-width section. Content is centred up to a wide max width on large screens. */
export function Section({ id, children, tone = "night", className }: SectionProps) {
  return (
    <section id={id} className={cx("relative overflow-hidden px-6 py-24 md:px-12 md:py-32", tones[tone], className)}>
      <div className="relative mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
