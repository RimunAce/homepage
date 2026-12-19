"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./site-footer.module.css";

function CopyIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true">
      <rect x="7" y="7" width="10" height="11" rx="1.5" />
      <path d="M12.5 4V3.5A1.5 1.5 0 0 0 11 2H4a1.5 1.5 0 0 0-1.5 1.5v8A1.5 1.5 0 0 0 4 13h.5" />
    </svg>
  );
}

export default function Contact() {
  const [feedback, setFeedback] = useState("");
  const timer = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback(`Copied ${value}`);
    } catch {
      setFeedback(`Copy failed. Select ${value} to copy it.`);
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFeedback(""), 3500);
  }

  return (
    <div className={styles.channels}>
      <a href="https://github.com/RimunAce" target="_blank" rel="noopener noreferrer">
        GitHub <span>@RimunAce</span> <span aria-hidden="true">↗</span>
      </a>
      <div className={styles.discord}>
        <p>Discord <span>respire</span></p>
        <button type="button" onClick={() => copy("respire")} aria-label="Copy Discord username respire">
          <CopyIcon />
        </button>
      </div>
      <button type="button" className={styles.copyMail} onClick={() => copy("hi@respire.my")}>
        Copy email <CopyIcon />
      </button>
      <span role="status" className={styles.feedback}>{feedback}</span>
    </div>
  );
}
