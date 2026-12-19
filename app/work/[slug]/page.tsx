import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WorkLinks, WorkPreview } from "../../components/SelectedWork";
import styles from "../../components/selected-work.module.css";
import { work, workIds, type WorkId } from "../../lib/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return workIds.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: WorkId }> };

// Native navigation prevents Next from appending a second fragment to a cached /#work URL.
function HomeLink({ section, children, className }: {
  section: WorkId | "contact";
  children: string;
  className?: string;
}) {
  return <a href={`/#${section}`} className={className}>{children}</a>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!workIds.includes(slug)) notFound();
  const { name, subtitle, summary } = work[slug];
  const title = `${name} · ${subtitle} · Respire`;
  const url = `/work/${slug}`;
  const images = [{ url: `/images/work/${slug}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: `${name}: ${subtitle}` }];
  return {
    title, description: summary, alternates: { canonical: url },
    openGraph: { type: "article", siteName: "Respire", locale: "en_MY", title, description: summary, url, images },
    twitter: { card: "summary_large_image", title, description: summary, images },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  if (!workIds.includes(slug)) notFound();
  const entry = work[slug];
  const next = workIds[(workIds.indexOf(slug) + 1) % workIds.length];

  return (
    <main className={`wrap ${styles.story}`}>
      <HomeLink className={styles.back} section={slug}>Back to selected work</HomeLink>
      <header>
        <h1 className="section-title">{entry.name}</h1>
        <p className={styles.subtitle}>{entry.subtitle}</p>
        <p>{entry.summary}</p>
      </header>
      <article className={styles.study}>
        <div>
          <h2>{entry.question}</h2>
          <p>{entry.context}</p>
          <p>{entry.contribution}</p>
          <p>{entry.approach}</p>
          <p>{entry.example}</p>
          <WorkLinks id={slug} details />
        </div>
        <WorkPreview id={slug} />
      </article>
      <nav className={styles.links} aria-label="More from Respire">
        <Link href={`/work/${next}`}>Next: {work[next].name}</Link>
        <HomeLink section="contact">Bother me</HomeLink>
      </nav>
    </main>
  );
}
