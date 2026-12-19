"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { Phase } from "../lib/daylight";
import styles from "./home.module.css";

type Lighting = {
  phase: Phase;
  preview: Phase | "auto";
  setLive: (phase: Phase) => void;
  setPreview: (phase: Phase | "auto") => void;
};

const LightingContext = createContext<Lighting | null>(null);

export function LightingProvider({ children }: { children: ReactNode }) {
  const [live, setLive] = useState<Phase>("day");
  const [preview, setPreview] = useState<Lighting["preview"]>("auto");
  const phase = preview === "auto" ? live : preview;

  return (
    <LightingContext.Provider value={{ phase, preview, setLive, setPreview }}>
      <div className={styles.world} data-light={phase}>{children}</div>
    </LightingContext.Provider>
  );
}

export function useLighting() {
  return useContext(LightingContext)!;
}

// A scene can finish loading after the clock changes, or mount again on a motion preference change.
export function useSceneLighting(scene: RefObject<{ setLight: (phase: Phase) => void } | null | undefined>) {
  const { phase } = useLighting();
  const latest = useRef(phase);
  useEffect(() => {
    latest.current = phase;
    scene.current?.setLight(phase);
  }, [phase, scene]);
  return latest;
}
