"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./journal.module.css";

type NewsItem = { title: string; link: string; source: string };
const cacheKey = "respire_news_v1";

function headlines(data: unknown): NewsItem[] {
  if (!Array.isArray(data)) return [];
  return data.filter((item) =>
    typeof item?.title === "string" && item.title.trim() &&
    typeof item.source === "string" && typeof item.link === "string" && /^https?:\/\//i.test(item.link)
  );
}

export default function NewsTicker() {
  const region = useRef<HTMLElement>(null);
  const [items, setItems] = useState<NewsItem[]>([]);
  const [status, setStatus] = useState<"loading" | "cached" | "live" | "unavailable">("loading");
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(true);
  const stopped = !inView || paused || focused || hovered || reduced;
  const current = items[index] ?? items[0];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(region.current!);
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    change();
    media.addEventListener("change", change);
    return () => {
      media.removeEventListener("change", change);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let saved: NewsItem[] = [];
    try {
      const cache = JSON.parse(localStorage.getItem(cacheKey) ?? "null");
      if (cache?.v === 1) saved = headlines(cache.news);
    } catch {
      // Some private browsing modes disable storage.
    }

    async function refresh() {
      try {
        const res = await fetch("/api/news", { signal: controller.signal });
        if (!res.ok) throw new Error("News unavailable");
        const news = headlines((await res.json()).news);
        if (!news.length) throw new Error("No headlines");
        saved = news;
        setItems(news);
        setStatus("live");
      } catch {
        if (controller.signal.aborted) return;
        setItems(saved);
        setStatus(saved.length ? "cached" : "unavailable");
        return;
      }
      try {
        localStorage.setItem(cacheKey, JSON.stringify({ v: 1, news: saved, ts: Date.now() }));
      } catch {
        // The live feed works without a cache.
      }
    }
    refresh();
    const timer = setInterval(refresh, 300000);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (stopped || items.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % items.length), 10000);
    return () => clearInterval(timer);
  }, [stopped, items.length]);

  return (
    <aside
      className={styles.news}
      aria-label="Malaysian headlines"
      ref={region}
    >
      <h2>Malaysia today {status === "cached" && <span>(saved)</span>}</h2>
      {current ? (
        <div
          className={styles.headlines}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-live={stopped ? "polite" : "off"}
        >
          {items.map((item) => (
            <a key={item.title} href={item.link} target="_blank" rel="noopener noreferrer" aria-hidden={item !== current}>
              <span>{item.source}</span> {item.title}
            </a>
          ))}
        </div>
      ) : (
        <p role="status">{status === "loading" ? "Loading headlines…" : "Headlines are unavailable. I’ll check again in five minutes."}</p>
      )}
      {items.length > 1 && (
        <div className={styles.newsControls}>
          {!reduced && (
            <button type="button" onClick={() => setPaused((value) => !value)}>
              {paused ? "Resume" : "Pause"}
            </button>
          )}
          <button type="button" onClick={() => setIndex((i) => (i + 1) % items.length)}>Next headline</button>
        </div>
      )}
    </aside>
  );
}
