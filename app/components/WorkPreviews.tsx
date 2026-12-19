"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import styles from "./selected-work.module.css";

// CAMS global hourly PM2.5 via Open-Meteo, 5.90° N 116.10° E, 25 Nov 2026 MYT.
const particles = [
  6.2, 5.1, 4.9, 5.0, 4.9, 4.7, 4.6, 4.4, 9.1, 8.3, 7.8, 7.5,
  7.3, 6.7, 5.8, 5.1, 4.7, 5.0, 6.0, 6.6, 5.4, 6.1, 6.8, 7.3,
];
const line = particles.map((value, i) => `${i * 24},${(10 - value) * 24}`).join(" ");

export function AirChart() {
  const [hour, setHour] = useState(8);
  const gradient = useId();
  const reading = particles[hour].toFixed(1);
  const time = `${String(hour).padStart(2, "0")}:00`;
  return (
    <figure className={styles.air}>
      <figcaption>Penampang · 25 Nov 2026</figcaption>
      <div className={styles.reading}>
        <span><strong>{reading}</strong> µg/m³</span>
        <span>{time} MYT</span>
      </div>
      <label className={styles.graph}>
        <span>Hourly PM2.5 (fine particles)</span>
        <span className={styles.hint}>Select an hour on the graph</span>
        <span className={styles.plot}>
          <svg viewBox="0 0 552 156" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id={gradient} x2="0" y2="1">
                <stop stopColor="#81caff" stopOpacity=".44" />
                <stop offset="1" stopColor="#73a4ff" stopOpacity=".02" />
              </linearGradient>
            </defs>
            <path d="M0 24H552 M0 72H552 M0 120H552" stroke="#cedfff" strokeOpacity=".2" strokeDasharray="3 6" />
            <polygon points={`0,156 ${line} 552,156`} fill={`url(#${gradient})`} />
            <polyline points={line} fill="none" stroke="#94d6ff" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className={styles.tracer} style={{ left: `${hour / 23 * 100}%`, top: `${(10 - particles[hour]) / 6.5 * 100}%` }} />
          <input type="range" min="0" max="23" step="1" value={hour}
            aria-valuetext={`${time} Malaysian time, ${reading} micrograms per cubic metre`}
            onChange={(event) => setHour(event.currentTarget.valueAsNumber)} />
        </span>
      </label>
      <div className={styles.ticks} aria-hidden="true">
        {[0, 6, 12, 18, 23].map(tick => (
          <span key={tick} style={{ left: `${tick / 23 * 100}%` }}>{String(tick).padStart(2, "0")}:00</span>
        ))}
      </div>
      <p className={styles.credit}>
        Model example ·{" "}
        <a href="https://ads.atmosphere.copernicus.eu/datasets/cams-global-atmospheric-composition-forecasts">CAMS</a>
        {" via "}<a href="https://open-meteo.com/en/docs/air-quality-api">Open-Meteo</a>
      </p>
    </figure>
  );
}

const walks = [
  {
    name: "Boat House", distance: "2.50 km", x: 181, y: 171,
    path: "M524,357 517,360 506,359 500,353 498,342 403,301 399,302 396,301 380,325 373,331 364,335 351,337 340,334 271,304 279,291 304,275 315,265 320,255 323,244 323,228 307,186 303,167 305,135 320,90 318,76 307,57 278,64 270,69 265,75 259,88 258,97 259,107 279,137 254,156 241,172 234,177 193,190 184,197 176,198 170,194 169,187 181,171",
  },
  {
    name: "Masjid UMS", distance: "988 m", x: 728, y: 225,
    path: "M524,357 528,349 528,339 525,334 529,317 547,287 642,227 650,218 676,239 688,266 710,272 728,225",
  },
  {
    name: "EcoCampus Lake", distance: "747 m", x: 587, y: 502,
    path: "M524,357 528,356 528,358 537,359 617,394 619,397 630,400 637,404 636,406 647,433 650,437 649,440 587,502",
  },
];

export function CampusMap() {
  const [destination, setDestination] = useState(0);
  const [animate, setAnimate] = useState(false);
  const walk = walks[destination];
  return (
    <figure className={styles.walk}>
      <div className={styles.map}>
        <Image src="/images/work/campus.webp" alt="" width={1800} height={1120} unoptimized />
        <svg viewBox="0 0 900 560" aria-hidden="true">
          <path key={walk.name} className={animate ? styles.draw : undefined} d={walk.path} fill="none"
            pathLength="1" stroke="#8ff9d0" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="524" cy="357" r="11" stroke="#fff" strokeWidth="5" fill="#0c1e24" />
          <circle cx={walk.x} cy={walk.y} r="14" stroke="#0c1e24" strokeWidth="5" fill="#8ff9d0" />
        </svg>
        <span className={styles.start} data-south={walk.y > 357}>Clock Tower</span>
        <span className={styles.end} style={{ left: `${walk.x / 9}%`, top: `${walk.y / 5.6}%` }}>{walk.name}</span>
        <span className={styles.distance} aria-live="polite">
          <span className="sr-only">Walk to {walk.name}: </span>{walk.distance}
        </span>
      </div>
      <figcaption>Walk from the UMS Clock Tower to:</figcaption>
      <div className={styles.destinations}>
        {walks.map(({ name }, index) => (
          <button type="button" key={name} aria-pressed={index === destination}
            onClick={(event) => { setAnimate(event.detail > 0); setDestination(index); }}>{name}</button>
        ))}
      </div>
      <p className={styles.credit}>
        Example routes · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
      </p>
    </figure>
  );
}

const screens = {
  aquams: {
    name: "AQUAMS dashboard", image: "/images/work/air-monitoring.png",
    alt: "Penampang AQI of 25, a 24-hour trend and the six pollutant readings",
    areas: [
      { label: "Air quality", x: 195, y: 277, width: 500, height: 207, note: "The latest index is 25. PM2.5 drives the reading." },
      { label: "Trend", x: 195, y: 506, width: 510, height: 280, note: "Each point on the trend uses a 24-hour running average." },
      { label: "Pollutants", x: 195, y: 807, width: 1216, height: 193, note: "Individual readings use different units for particles and gases." },
    ],
  },
  "compliance-system": {
    name: "Compliance portal", image: "/images/work/compliance.png",
    alt: "Malay-language admin portal with project assignments and data management tools",
    areas: [
      { label: "Assignments", x: 352, y: 336, width: 901, height: 217, note: "Administrators assign each project to its officers here." },
      { label: "Records", x: 352, y: 601, width: 901, height: 273, note: "This section groups master data, user settings, reporting and the audit log." },
    ],
  },
};

export function Dashboard({ id }: { id: keyof typeof screens }) {
  const screen = screens[id];
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const [view, setView] = useState(-1);
  const [zoom, setZoom] = useState(false);
  const [open, setOpen] = useState(false);
  const area = screen.areas[view];
  const width = area?.width ?? 1620;
  const height = area?.height ?? 1028;

  function show(index: number) {
    setView(index);
    setZoom(false);
  }

  return (
    <>
      <button type="button" className={id === "aquams" ? styles.inspect : styles.portal}
        aria-haspopup="dialog" onClick={() => { show(-1); setOpen(true); dialog.current?.showModal(); }}>
        {id === "compliance-system" &&
          <Image src={screen.image} width={1620} height={1028} alt={screen.alt} unoptimized />}
        <span>{id === "aquams" ? "View dashboard" : "Inspect portal"}</span>
        <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true">
          <path d="M2 7V2h5m4 0h5v5m0 4v5h-5m-4 0H2v-5" />
        </svg>
      </button>
      <dialog ref={dialog} className={styles.viewer} aria-labelledby={title} onClose={() => setOpen(false)}>
        <div className={styles.toolbar}>
          <h2 id={title}>{screen.name}</h2>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <div className={styles.views}>
          <button type="button" aria-pressed={!area} onClick={() => show(-1)}>Overview</button>
          {screen.areas.map(({ label }, index) => (
            <button type="button" key={label} aria-pressed={index === view} onClick={() => show(index)}>{label}</button>
          ))}
          <button type="button" className={styles.zoom} onClick={() => setZoom(!zoom)}>{zoom ? "Fit to screen" : "Zoom in"}</button>
        </div>
        <div key={view} className={styles.viewport} tabIndex={zoom ? 0 : undefined} data-zoom={zoom}
          role="region" aria-label={zoom ? "Zoomed image, scroll to pan" : "Image preview"}>
          {open && (
            <svg viewBox={`${area?.x ?? 0} ${area?.y ?? 0} ${width} ${height}`}
              width={width} height={height} role="img" aria-label={area?.label ?? screen.alt}
              style={{ width: zoom ? `max(170%, ${width}px)` : "auto", aspectRatio: `${width}/${height}` }}>
              <image href={screen.image} width="1620" height="1028" />
            </svg>
          )}
        </div>
        <div className={styles.viewerNote}>
          <p aria-live="polite">{area?.note ?? screen.alt}</p>
          <a href={screen.image} target="_blank" rel="noopener noreferrer">Full size <span aria-hidden="true">↗</span></a>
        </div>
      </dialog>
    </>
  );
}
