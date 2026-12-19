"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./webring.module.css";
import type { mountKeyring } from "../lib/keyring";
import { useSceneLighting } from "./Lighting";

const charms = ["junko", "mystia", "zavents"];
type Neighbour = { name: string; href: string; host: string };

export default function Keyring({ neighbours, children }: { neighbours: Neighbour[]; children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof mountKeyring> | null>(null);
  const light = useSceneLighting(scene);
  const active = useRef(-1);
  const showRing = charms.every((name) => neighbours.some((site) => site.name === name));

  useEffect(() => {
    const element = canvas.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const interactive = matchMedia("(any-hover: hover) and (prefers-reduced-motion: no-preference)");
    let disposed = false;

    function stop() {
      observer.disconnect();
      element?.removeAttribute("data-ready");
      scene.current?.dispose();
      scene.current = null;
    }

    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!interactive.matches || disposed) return;
      try {
        const context = element.getContext("webgl2", { alpha: true, antialias: true });
        if (!context) return;
        const [{ mountKeyring }] = await Promise.all([
          import("../lib/keyring"),
          document.fonts.load("800 80px Manrope"),
        ]);
        if (disposed || !interactive.matches || scene.current || context.isContextLost()) return;
        scene.current = mountKeyring(element, context);
        if (light.current !== "day") scene.current.setLight(light.current);
        if (active.current !== -1) scene.current.highlight(active.current, false);
        element.setAttribute("data-ready", "");
      } catch {
        stop();
      }
    }, { rootMargin: "300px" });

    const sync = () => {
      if (interactive.matches) observer.observe(element);
      else stop();
    };
    sync();
    interactive.addEventListener("change", sync);
    element.addEventListener("webglcontextlost", stop);
    return () => {
      disposed = true;
      interactive.removeEventListener("change", sync);
      element.removeEventListener("webglcontextlost", stop);
      stop();
    };
  }, [showRing, light]);

  function highlight(index: number, animate: boolean) {
    active.current = index;
    scene.current?.highlight(index, animate);
  }

  return (
    <div className={styles.layout} data-keyring={showRing}>
      {showRing && (
        <div className={styles.scene} aria-hidden="true">
          <Image src="/images/keyring.webp" width={1600} height={1120} alt="" draggable={false} unoptimized />
          <canvas ref={canvas} width={800} height={560} />
        </div>
      )}
      <div className={styles.directory}>
        {children}
        {neighbours.length ? (
          <nav aria-labelledby="webring-title">
            {neighbours.map((site) => {
              const index = charms.indexOf(site.name);
              return (
                <a
                  className={styles.site}
                  data-charm={index}
                  key={site.href}
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerEnter={(event) => { if (event.pointerType === "mouse") highlight(index, true); }}
                  onPointerLeave={(event) => { if (event.pointerType === "mouse") highlight(-1, true); }}
                  onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) highlight(index, false); }}
                  onBlur={() => highlight(-1, false)}
                >
                  <span className={styles.name}>{site.name}</span>
                  <span className={styles.host}>{site.host}</span>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                    <path d="M4 20 20 4M5 4h15v15" />
                  </svg>
                  {showRing && index !== -1 && (
                    <span className={styles.projection} aria-hidden="true"><span className={styles.hit} /></span>
                  )}
                </a>
              );
            })}
          </nav>
        ) : <p className="status-message">I’m the only one in the ring for now.</p>}
      </div>
    </div>
  );
}
