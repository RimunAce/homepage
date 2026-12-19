import Teto from "./Teto";
import MalaysiaTime from "./MalaysiaTime";
import Wordmark from "./Wordmark";
import styles from "./home.module.css";

export default function Bio() {
  return (
    <section id="bio" className={styles.opening} aria-labelledby="name">
      <div className={styles.composition}>
        <Wordmark />
        <Teto />
        <div className={styles.intro}>
          <p className={styles.role}>Developer <br />&amp; Forester.</p>
          <p>Enjoyer of many, <br />hater of none(?).</p>
        </div>
        <div className={styles.signoff}>
          <p>Live, Love, Accept.</p>
          <MalaysiaTime />
        </div>
      </div>
      <a href="#work" className={styles.down}>
        <svg width="16" height="20" viewBox="0 0 16 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M8 1v17m-6.5-6.5L8 18l6.5-6.5" />
        </svg>
        Selected work
      </a>
    </section>
  );
}
