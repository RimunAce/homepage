import Link from "next/link";
import SafeImage from "./SafeImage";
import styles from "./home.module.css";
import { personDescription } from "../lib/site-identity";

const routeLink =
  "inline-flex min-h-11 items-center text-sm font-semibold text-[#f2f3f6] underline decoration-white/35 underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function Bio() {
  return (
    <section id="bio" className={styles.stage}>
      <figure className={styles.portrait}>
        <SafeImage
          src="https://syd.cloud.appwrite.io/v1/storage/buckets/gallery/files/teto-jpg/view?project=68f8d96a0021b0ae0895"
          alt="Kasane Teto portrait"
          width={960}
          height={960}
          sizes="(min-width: 1152px) 1088px, 100vw"
          priority
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </figure>
      <div className={styles.plate}>
        <div>
          <div className={styles.companion}>
            <SafeImage
              src="https://syd.cloud.appwrite.io/v1/storage/buckets/gallery/files/teto/view?project=68f8d96a0021b0ae0895"
              alt="Kasane Teto standing beside the introduction"
              fill
              sizes="(min-width: 672px) 104px, 88px"
              className="object-contain"
            />
          </div>
          <div className={styles.plateHeading}>
            <h1 className={styles.title}>Live, Love, Accept.</h1>
          </div>
          <p className={styles.voice}>
            Enjoyer of many, hater of none(?). Kasane Teto is the redhead who lives here.
          </p>
          <p className={styles.job}>{personDescription}</p>
        </div>
      </div>
      <div className={styles.directory}>
          <nav aria-label="Explore Respire’s homepage" className={styles.routes}>
            <Link href="/gallery" className={routeLink}>Photos</Link>
            <Link href="/anilist" className={routeLink}>Anime &amp; manga</Link>
            <Link href="/music" className={routeLink}>Music stays on</Link>
          </nav>
          <p className={styles.note}>
            I rebuilt this place once. Then I rebuilt the rebuild. The old site is still up at{" "}
            <a
              href="https://other.respire.my"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f2f3f6] underline decoration-white/40 underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              other.respire.my
            </a>
            .
          </p>
      </div>
    </section>
  );
}
