"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { useIntro } from "@/components/shared/IntroProvider";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";

/** Quick links on a small paper strip, shown once the guest scrolls past the hero. */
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
          <ul className="paper pointer-events-auto flex items-center gap-0.5 rounded-full border border-cocoa/10 p-1.5 shadow-lift [--paper:#f8f1e6]">
            {wedding.navigation.map((item) => (
              <li key={item.id}>
                <motion.a
                  href={`#${item.id}`}
                  whileTap={{ scale: 0.92 }}
                  className="block rounded-full px-3.5 py-2.5 font-caps text-[0.62rem] uppercase tracking-[0.16em] text-cocoa transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-cocoa sm:px-5 sm:text-[0.72rem]"
                >
                  {item.label}
                </motion.a>
              </li>
            ))}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
