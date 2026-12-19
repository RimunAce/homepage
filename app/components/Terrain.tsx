"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { useLighting } from "./Lighting";
import styles from "./selected-work.module.css";

type Area = "sabah" | "kinabalu";
type Point = { x: number; y: number };
const centre = { x: .5, y: .5 };
const metresFormat = new Intl.NumberFormat("en-GB");
const directions: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 },
};

async function loadHeights(area: Area) {
  const image = new window.Image();
  image.src = `/images/work/${area}-height.png`;
  await image.decode();
  const canvas = document.createElement("canvas");
  const { width, height } = image;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No image sampler");
  ctx.drawImage(image, 0, 0);
  return ctx.getImageData(0, 0, width, height);
}

function elevation(data: ImageData, point: Point) {
  const x = Math.min(data.width - 1, Math.floor(point.x * data.width));
  const y = Math.min(data.height - 1, Math.floor(point.y * data.height));
  const value = data.data[4 * (y * data.width + x)];
  if (!value) return "Outside relief";
  if (value === 1) return "Sea level";
  // Inverse of the two elevation intervals encoded by scripts/relief.py.
  const metres = value <= 52 ? (value - 2) * 2 : 100 + (value - 52) * 20;
  return `≈ ${metresFormat.format(metres)} m`;
}

const bound = (value: number) => Math.max(0, Math.min(1, value));

function coordinates(event: PointerEvent<HTMLButtonElement> | MouseEvent<HTMLButtonElement>) {
  const { offsetX, offsetY } = event.nativeEvent;
  return { x: bound(offsetX / event.currentTarget.clientWidth), y: bound(offsetY / event.currentTarget.clientHeight) };
}

function useHeights(area: Area | undefined) {
  const [sample, setSample] = useState<{ area: Area; data: ImageData | null }>();
  useEffect(() => {
    if (!area) return;
    let active = true;
    loadHeights(area).then(
      (data) => { if (active) setSample({ area, data }); },
      () => { if (active) setSample({ area, data: null }); },
    );
    return () => { active = false; };
  }, [area]);
  return sample && sample.area === area ? sample.data : undefined;
}

function useTilt() {
  const plane = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = plane.current!;
    const tilt = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const reset = () => { element.style.transform = ""; };
    function move(event: globalThis.PointerEvent) {
      if (!tilt.matches || event.pointerType !== "mouse") return;
      const rect = element.parentElement!.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      element.style.transform = `perspective(1000px) rotateX(${-4 * y}deg) rotateY(${5 * x}deg)`;
    }
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", reset);
    element.addEventListener("keydown", reset);
    tilt.addEventListener("change", reset);
    return () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      element.removeEventListener("keydown", reset);
      tilt.removeEventListener("change", reset);
    };
  }, []);
  return plane;
}

export default function Terrain() {
  const { phase } = useLighting();
  const [area, setArea] = useState<Area>("sabah");
  const [loaded, setLoaded] = useState<Area>();
  const [failed, setFailed] = useState<string[]>([]);
  const [contours, setContours] = useState(false);
  const [marker, setMarker] = useState<Point & { pinned: boolean }>();
  const plane = useTilt();
  const zoomed = area === "kinabalu";
  const location = zoomed ? "Mount Kinabalu" : "Western Sabah";
  const path = `/images/work/${area}`;
  const image = `${path}${phase === "day" ? "" : `-${phase}`}.webp`;
  const source = failed.includes(image) ? `${path}.webp` : image;
  const lines = `${path}-contours.webp`;
  const missingLines = failed.includes(lines);
  const unavailable = failed.includes(source);
  // All four light variants share one projection. A time change keeps the marker and focus.
  const ready = area === loaded && !unavailable;
  const heights = useHeights(ready ? area : undefined);
  const pinned = !!marker?.pinned;

  function reading() {
    if (unavailable) return "Map unavailable";
    if (!ready) return "Loading relief…";
    if (heights === null) return "Elevation unavailable";
    if (!heights) return "Loading elevations…";
    return marker ? elevation(heights, marker) : "Select a point for elevation";
  }

  return (
    <figure className={styles.terrain}>
      <div className={styles.relief}>
        <div ref={plane} className={styles.plane}>
          {!unavailable && <Image key={area} src={source} width={2000} height={1220} unoptimized draggable={false}
            alt={zoomed ? "Close view of Mount Kinabalu’s ridges" : "Relief of western Sabah from the coast at Kota Kinabalu to Mount Kinabalu"}
            onLoad={() => setLoaded(area)} onError={() => setFailed(previous => [...previous, source])} />}
          {ready && contours && !missingLines && (
            <Image src={lines} width={2000} height={1220} alt="" unoptimized
              className={styles.contours} onError={() => setFailed(previous => [...previous, lines])} />
          )}
          {heights && (
            <button type="button" className={styles.probe} aria-label="Inspect elevation"
              aria-describedby="terrain-hint terrain-height" aria-pressed={pinned}
              onPointerMove={(event) => {
                if (!pinned && event.pointerType === "mouse") setMarker({ ...coordinates(event), pinned: false });
              }}
              onPointerLeave={() => { if (!pinned) setMarker(undefined); }}
              onClick={(event) => {
                const next = event.detail ? coordinates(event) : centre;
                const clear = marker?.pinned && (!event.detail || Math.hypot(next.x - marker.x, next.y - marker.y) < .025);
                setMarker(clear ? undefined : { ...next, pinned: true });
              }}
              onKeyDown={(event) => {
                const change = directions[event.key];
                if (event.key === "Escape") setMarker(undefined);
                if (!change) return;
                event.preventDefault();
                const from = marker ?? centre;
                const step = event.shiftKey ? .05 : .01;
                setMarker({ x: bound(from.x + change.x * step), y: bound(from.y + change.y * step), pinned: true });
              }}>
              {marker && <span style={{
                left: `clamp(.5rem, ${marker.x * 100}%, 100% - .5rem)`,
                top: `clamp(.5rem, ${marker.y * 100}%, 100% - .5rem)`,
              }} />}
            </button>
          )}
          <button type="button" className={styles.peak} data-zoomed={zoomed}
            aria-label={zoomed ? "Return to western Sabah" : "Zoom in on Mount Kinabalu"}
            onClick={() => {
              setArea(zoomed ? "sabah" : "kinabalu");
              setMarker(undefined);
            }}>
            {zoomed ? "Western Sabah" : "Mt Kinabalu"}
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="7.5" cy="7.5" r="6" /><path d="m12 12 5 5M4 7.5h7" />
              {!zoomed && <path d="M7.5 4v7" />}
            </svg>
          </button>
          {!zoomed && <>
            <a className={styles.ums} href="#greenmiles">UMS <span>GreenMiles</span></a>
            <a className={styles.penampang} href="#aquams">Penampang <span>AQUAMS</span></a>
          </>}
        </div>
      </div>
      <div className={styles.options}>
        <span id="terrain-hint" className="sr-only">
          Use arrow keys to move the elevation marker, Shift for larger steps and Escape to clear.
        </span>
        <span id="terrain-height" className={marker ? styles.elevation : undefined} aria-live={pinned || !heights ? "polite" : "off"}>
          {reading()}
        </span>
        <button type="button" disabled={!ready || missingLines} aria-pressed={contours && !missingLines}
          onClick={() => setContours(!contours)}>
          {missingLines ? "No contours" : contours ? "Contours: 250 m" : "Contours"}
        </button>
      </div>
      <figcaption className={styles.credit}>
        {location} · Height exaggerated ·{" "}
        <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">
          Mapzen, USGS &amp; NOAA
        </a>
      </figcaption>
    </figure>
  );
}
