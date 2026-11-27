"use client";

import { useSyncExternalStore } from "react";

export interface CountdownValue {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function subscribe(onTick: () => void): () => void {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

const nowInSeconds = () => Math.floor(Date.now() / 1000);
const serverSnapshot = () => null;

/** Time left until `targetIso`. Returns null during server rendering so the HTML matches on hydration. */
export function useCountdown(targetIso: string): CountdownValue | null {
  const now = useSyncExternalStore(subscribe, nowInSeconds, serverSnapshot);
  if (now === null) return null;

  const left = Math.max(0, Math.floor(Date.parse(targetIso) / 1000) - now);
  return {
    days: Math.floor(left / 86400),
    hours: Math.floor((left % 86400) / 3600),
    minutes: Math.floor((left % 3600) / 60),
    seconds: left % 60,
    done: left === 0,
  };
}
