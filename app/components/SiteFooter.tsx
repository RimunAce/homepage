import { modelUrl } from "../lib/teto";
import Contact from "./Contact";
import Webring from "./Webring";
import styles from "./site-footer.module.css";

export default function SiteFooter() {
  return (
    <footer className={`wrap chapter ${styles.footer}`}>
      <Webring />
      <section id="contact" className={styles.contact} aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">Bother me</h2>
          <a href="mailto:hi@respire.my" className={styles.email}>hi@respire.my</a>
        </div>
        <Contact />
      </section>
      <div className={styles.base}>
        <p>© {new Date().getFullYear()} Respire</p>
        <p className={styles.credits}>
          <a href={modelUrl}>Kasane Teto plush</a> by <a href="https://sketchfab.com/06romka0">MyAT</a>
          {" "}(<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), custom lighting and tag
        </p>
        <a href="https://other.respire.my" target="_blank" rel="noopener noreferrer">
          Old site <span aria-hidden="true">↗</span>
        </a>
        <a className={styles.top} href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
