"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState, type ComponentType, type SVGProps } from "react";
import { useIntro } from "@/components/shared/IntroProvider";
import { HomeIcon, MapPinIcon, SparkleIcon } from "@/components/ui/Icons";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";
import type { SectionId } from "@/types/wedding";

const ICONS: Partial<Record<SectionId, ComponentType<SVGProps<SVGSVGElement>>>> = {
  home: HomeIcon,
  events: SparkleIcon,
  venue: MapPinIcon,
};

/** Quick links pinned to the bottom of the screen once the guest scrolls past the hero. */
export function FloatingNav() {
  const { opened } = useIntro();
  const { scrollY } = useScroll();
  const [pastHero, setPastHero] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setPastHero(y > window.innerHeight * 0.7);
  });

  return (
    <AnimatePresence>
      {opened && pastHero && (
        <motion.nav
          aria-label="Quick links"
          className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-3 sm:bottom-6"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_SOFT }}
        >
          <ul className="pointer-events-auto flex items-center gap-1 rounded-full border border-gold/35 bg-night/75 p-1.5 shadow-deep backdrop-blur-md">
            {wedding.navigation.map((item) => {
              const Icon = ICONS[item.id] ?? SparkleIcon;
              return (
                <li key={item.id}>
                  <motion.a
                    href={`#${item.id}`}
                    whileTap={{ scale: 0.92 }}
                    className="flex items-center gap-2 rounded-full px-4 py-2.5 font-caps text-[0.62rem] uppercase tracking-[0.2em] text-gold-light transition-colors hover:bg-gold/15 hover:text-ivory focus-visible:outline-2 focus-visible:outline-gold sm:px-5 sm:text-[0.7rem]"
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </motion.a>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
