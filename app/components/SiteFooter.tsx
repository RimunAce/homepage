import Link from "next/link";
import styles from "./site-footer.module.css";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.frame}>
        <div className={styles.left}>
          <div className={styles.call}>
            <p className={styles.hello}>Say hello</p>
            <p className={styles.prompt}>Collaborations, questions, and thoughts welcome.</p>
          </div>

          <nav aria-label="Contact" className={styles.contact}>
            <a href="mailto:hi@respire.my" className={styles.link}>
              hi@respire.my
            </a>
            <a href="https://github.com/RimunAce" target="_blank" rel="noopener noreferrer" className={styles.link}>
              GitHub
            </a>
            <a href="https://anilist.co/user/Reuzin" target="_blank" rel="noopener noreferrer" className={styles.link}>
              AniList
            </a>
          </nav>
        </div>

        <div className={styles.right}>
          <nav aria-label="Site pages" className={styles.rooms}>
            <p className={styles.label}>Rooms</p>
            <ul className={styles.list}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/anilist">AniList</Link></li>
              <li><Link href="/music">Music</Link></li>
            </ul>
          </nav>

          <div className={styles.marker}>
            <a href="#top" className={styles.topLink}>
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.base}>
        <div className={styles.note}>
          <p>Respire. <span className={styles.muted}>Developer and Forester.</span></p>
          <p className={styles.meta}>
            The old world is still up at{" "}
            <a href="https://other.respire.my" target="_blank" rel="noopener noreferrer">
              other.respire.my
            </a>
            .
          </p>
        </div>

        <div className={styles.bottom}>
          <p className={styles.year}>© {year} Respire</p>
          <p className={styles.colophon}>
            Set in <span className={styles.font}>Manrope</span>, <span className={styles.font}>DM Sans</span>, and <span className={styles.font}>IBM Plex Mono</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
