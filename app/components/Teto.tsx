"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { mountPlush } from "../lib/plush-viewer";
import { modelUrl } from "../lib/teto";
import { useSceneLighting } from "./Lighting";
import styles from "./home.module.css";

const turn = Math.PI / 6;

export default function Teto() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const leftButton = useRef<HTMLButtonElement>(null);
  const coast = useRef(0);
  const viewer = useRef<Awaited<ReturnType<typeof mountPlush>>>(undefined);
  const light = useSceneLighting(viewer);
  const tag = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "fallback">("loading");
  const [turned, setTurned] = useState(false);
  const [showTag, setShowTag] = useState(false);

  useEffect(() => {
    const element = canvas.current!;
    const controller = new AbortController();
    const { signal } = controller;
    function fallback() {
      if (signal.aborted) return;
      cancelAnimationFrame(coast.current);
      controller.abort();
      viewer.current = undefined;
      setState("fallback");
    }

    const context = element.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) {
      fallback();
      return;
    }
    element.addEventListener("webglcontextlost", fallback, { signal });
    const timeout = window.setTimeout(fallback, 20000);
    import("../lib/plush-viewer")
      .then(({ mountPlush }) => mountPlush(element, context, signal, setShowTag))
      .then((model) => {
        if (!model || signal.aborted) return;
        viewer.current = model;
        if (light.current !== "day") model.setLight(light.current);
        setState("ready");
      })
      .catch(fallback)
      .finally(() => clearTimeout(timeout));

    let pointer: number | null = null;
    let lastX = 0;
    let lastTime = 0;
    let speed = 0;
    let dragged = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    element.addEventListener("pointerdown", (event) => {
      if (!viewer.current || event.button !== 0 || !event.isPrimary) return;
      cancelAnimationFrame(coast.current);
      pointer = event.pointerId;
      lastX = event.clientX;
      lastTime = event.timeStamp;
      speed = 0;
      dragged = false;
      element.setPointerCapture(pointer);
    }, { signal });
    element.addEventListener("pointermove", (event) => {
      if (event.pointerId !== pointer || event.clientX === lastX) return;
      const delta = (event.clientX - lastX) * Math.PI / element.clientWidth;
      viewer.current?.rotate(delta);
      speed = delta / Math.max(8, event.timeStamp - lastTime);
      lastX = event.clientX;
      lastTime = event.timeStamp;
      if (!dragged) setTurned(true);
      dragged = true;
    }, { signal });
    element.addEventListener("pointerup", (event) => {
      if (event.pointerId !== pointer || reduced.matches || !dragged || event.timeStamp - lastTime > 70) return;
      const velocity = Math.max(-.006, Math.min(speed, .006));
      const start = performance.now();
      let previous = 0;
      function glide(now: number) {
        if (reduced.matches || document.hidden || signal.aborted) return;
        const progress = Math.min(1, Math.max(0, now - start) / 280);
        const angle = velocity * 280 / 3 * (1 - (1 - progress) ** 3);
        viewer.current?.rotate(angle - previous);
        previous = angle;
        if (progress < 1) coast.current = requestAnimationFrame(glide);
      }
      if (Math.abs(velocity) > .0003) coast.current = requestAnimationFrame(glide);
    }, { signal });
    element.addEventListener("lostpointercapture", () => { pointer = null; }, { signal });

    return () => {
      cancelAnimationFrame(coast.current);
      clearTimeout(timeout);
      controller.abort();
      viewer.current = undefined;
    };
  }, [light]);

  function rotate(amount: number) {
    cancelAnimationFrame(coast.current);
    viewer.current?.rotate(amount);
    setTurned(true);
  }

  function reset() {
    cancelAnimationFrame(coast.current);
    viewer.current?.reset();
    leftButton.current?.focus({ preventScroll: true });
    setTurned(false);
  }

  return (
    <figure className={styles.plush}>
      <div className={styles.model} data-state={state}>
        <Image
          src="/images/teto.webp"
          width={1200}
          height={1200}
          alt="A seated Kasane Teto plush with red twin drills and a grey uniform"
          fetchPriority="high"
          loading="eager"
          draggable={false}
          unoptimized
        />
        <canvas ref={canvas} width={1} height={1} aria-hidden="true" />
      </div>
      <figcaption
        className={styles.controls}
        onKeyDown={(event) => {
          if (state !== "ready") return;
          if (event.key === "ArrowLeft") rotate(-turn);
          else if (event.key === "ArrowRight") rotate(turn);
          else if (event.key === "Home") reset();
          else return;
          event.preventDefault();
        }}
      >
        {state === "loading" && <span role="status">Loading Teto in 3D…</span>}
        {state !== "ready" && (
          <a className={state === "loading" ? styles.stillLink : undefined} href={modelUrl}>View Teto in 3D on Sketchfab</a>
        )}
        {state === "ready" && (
          <>
            <button ref={leftButton} type="button" onClick={() => rotate(-turn)} aria-label="Turn Teto left" aria-keyshortcuts="ArrowLeft">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="m8 4-6 6 6 6M2 10h16" />
              </svg>
            </button>
            {turned ? <button type="button" onClick={reset} aria-keyshortcuts="Home">Reset view</button> : <span>Drag to rotate</span>}
            <button type="button" onClick={() => rotate(turn)} aria-label="Turn Teto right" aria-keyshortcuts="ArrowRight">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="m12 4 6 6-6 6M2 10h16" />
              </svg>
            </button>
          </>
        )}
      </figcaption>
      {state === "ready" && showTag && (
        <>
          <button type="button" className={styles.readTag} aria-haspopup="dialog"
            onClick={() => {
              cancelAnimationFrame(coast.current);
              tag.current?.showModal();
            }}>Read tag</button>
          <dialog ref={tag} className={styles.signature} aria-label="Teto’s fabric tag">
            <Image src="/images/signature.webp" alt="Respire. Developer × Forester. Made in Malaysia with love."
              width={864} height={444} unoptimized />
            <button type="button" onClick={() => tag.current?.close()}>Close</button>
          </dialog>
        </>
      )}
    </figure>
  );
}
