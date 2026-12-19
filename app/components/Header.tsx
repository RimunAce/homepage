"use client";

import { useEffect, useState } from "react";
import styles from "./home.module.css";

const links = [
  ["work", "Work"], ["projects", "Projects"], ["updates", "Diary"], ["webring", "Webring"],
];

export default function Header() {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)).reverse();
    function update() {
      const threshold = Math.max(110, innerHeight * .34);
      const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
      const section = atBottom ? sections[0] : sections.find((element) => element && element.getBoundingClientRect().top <= threshold);
      setCurrent(section?.id ?? "");
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className={styles.header} data-pinned={!!current}>
      <div className={styles.bar}>
        <a className={styles.brand} href="#top">Kasane</a>
        <nav aria-label="Main" className={styles.nav}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}>{label}</a>
          ))}
        </nav>
        <a href="#contact" className={styles.contact}>
          Bother me
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M2.5 2.5 13 13M3 13h10V3" />
          </svg>
        </a>
      </div>
    </header>
  );
}
