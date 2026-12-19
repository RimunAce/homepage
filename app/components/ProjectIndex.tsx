"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Project } from "../lib/content";
import SafeImage from "./SafeImage";
import styles from "./project-index.module.css";

type Item = Pick<Project, "title" | "description" | "tech" | "thumbnail" | "status"> & {
  href?: string;
  release?: string;
  featured: boolean;
};

export default function ProjectIndex({ items }: { items: Item[] }) {
  const featured = Math.max(0, items.findIndex(item => item.featured));
  const [selected, setSelected] = useState(featured);
  const [expanded, setExpanded] = useState([featured]);
  const intent = useRef(0);
  const prefix = useId();

  useEffect(() => () => clearTimeout(intent.current), []);

  function preview(index: number) {
    clearTimeout(intent.current);
    setSelected(index);
  }

  return (
    <div className={styles.index}>
      {items.map(({ title, description, tech, thumbnail, status, href, release }, index) => {
        const id = `${prefix}-${index}`;
        const active = (selected < items.length ? selected : featured) === index;
        const open = expanded.includes(index);
        return (
          <article key={id} className={styles.item} data-selected={active} data-open={open}>
            <div className={styles.row}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse" || !matchMedia("(min-width: 56rem) and (hover: hover)").matches) return;
                if (document.activeElement?.matches(":focus-visible") && document.activeElement.closest(`.${styles.preview}`)) return;
                intent.current = window.setTimeout(() => preview(index), 90);
              }}
              onPointerLeave={() => clearTimeout(intent.current)}
              onFocus={() => { if (matchMedia("(min-width: 56rem)").matches) preview(index); }}>
              <h3>
                <button type="button" aria-controls={id} className={styles.choose}
                  aria-pressed={active} onClick={() => preview(index)}>
                  {title}
                </button>
                <button type="button" aria-controls={id} className={styles.disclose}
                  aria-expanded={open}
                  onClick={() => setExpanded(open ? expanded.filter(i => i !== index) : [...expanded, index])}>
                  {title}
                </button>
              </h3>
              {status && status !== "Active" && <span className={styles.status}>{status}</span>}
              {href && (
                <a className={styles.outbound} href={href} aria-label={`Open ${title}`} target="_blank" rel="noopener noreferrer">
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            <div id={id} className={styles.preview} style={{ gridRow: `1 / span ${items.length}` }}>
              {thumbnail && (
                <div className={styles.image} data-icon={title === "VernierDNS"}>
                  <SafeImage src={thumbnail} width={960} height={540} sizes="(min-width: 100rem) 730px, (min-width: 56rem) 46vw, 91vw"
                    alt={`${title} preview`} fallbackLabel="Preview unavailable" />
                </div>
              )}
              <div className={styles.caption}>
                <p className={styles.projectName}>{title}</p>
                {status === "Active" && <span className={styles.status}>{items[index].featured ? "Currently building" : "Active project"}</span>}
              </div>
              {description && <p>{description}</p>}
              {tech.length > 0 && <p className={styles.tools}>{tech.join(", ")}</p>}
              <div className={styles.actions}>
                {href && (
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {href.startsWith("https://github.com/") ? "Source code" : `Visit ${title}`}
                  </a>
                )}
                {release && <a href={release} target="_blank" rel="noopener noreferrer">Releases</a>}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
