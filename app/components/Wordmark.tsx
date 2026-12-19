"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./home.module.css";

export default function Wordmark() {
  const [loaded, setLoaded] = useState(false);
  return (
    <h1 id="name" className={styles.name} data-loaded={loaded}>
      <span>Respire</span>
      <Image src="/images/respire-metal.webp" width={2772} height={633}
        unoptimized fetchPriority="high" loading="eager" alt="" draggable={false}
        onLoad={() => setLoaded(true)} onError={() => setLoaded(false)} />
    </h1>
  );
}
