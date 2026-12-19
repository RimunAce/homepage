"use client";

import { useEffect, useRef, useState } from "react";
import { malaysianLight } from "../lib/daylight";
import { useLighting } from "./Lighting";
import styles from "./home.module.css";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit",
});

export default function MalaysiaTime() {
  const [time, setTime] = useState("");
  const [difference, setDifference] = useState("");
  const [open, setOpen] = useState(false);
  const { preview, phase, setLive, setPreview } = useLighting();
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let timer: number;
    function update() {
      clearTimeout(timer);
      if (document.hidden) return;
      const now = new Date();
      const minutes = 480 + now.getTimezoneOffset();
      const hours = Math.floor(Math.abs(minutes) / 60);
      const rest = Math.abs(minutes) % 60;
      const delta = [hours && `${hours}h`, rest && `${rest}m`].filter(Boolean).join(" ");
      setDifference(minutes ? `${delta} ${minutes > 0 ? "ahead of" : "behind"} you` : "Same time as you");
      const local = clock.format(now);
      setTime(local);
      setLive(malaysianLight(Number(local.slice(0, 2))));
      timer = window.setTimeout(update, 60000 - Date.now() % 60000);
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [setLive]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!panel.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <div ref={panel} className={styles.time} onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <noscript>Malaysia · UTC+8</noscript>
      <button ref={trigger} type="button" className={styles.clock} aria-expanded={open}
        onClick={() => setOpen(!open)}>
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          {phase === "night" ? <path d="M17.9 12.3A8.3 8.3 0 0 1 7.7 2.1a8.3 8.3 0 1 0 10.2 10.2Z" /> :
            <><circle cx="10" cy="10" r="4" /><path d="M10 0v3m0 14v3M0 10h3m14 0h3M3 3l2 2m10 10 2 2M3 17l2-2M15 5l2-2" /></>}
        </svg>
        Malaysia <time>{time || "UTC+8"}</time>
        <span className="sr-only">Compare with your local time and preview lighting</span>
        {open && <span className={styles.difference}>{difference}</span>}
      </button>
      {open && (
        <div className={styles.lighting}>
          <label htmlFor="light-preview">Lighting</label>
          <select id="light-preview" value={preview} onChange={(event) => setPreview(event.target.value as typeof preview)}>
            <option value="auto">Malaysia time</option>
            <option value="morning">Morning</option>
            <option value="day">Afternoon</option>
            <option value="evening">Evening</option>
            <option value="night">Night</option>
          </select>
        </div>
      )}
    </div>
  );
}
