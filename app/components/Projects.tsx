import { fetchProjects, type Project } from "../lib/content";
import { releasesFor, repository } from "../lib/releases";
import ProjectIndex from "./ProjectIndex";
import SafeImage from "./SafeImage";
import styles from "./journal.module.css";

const calendar = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kuala_Lumpur", day: "numeric", month: "short", year: "numeric",
});

function urlFor(link: string) {
  return /^https?:\/\//i.test(link) && URL.canParse(link) ? new URL(link) : null;
}

function ArchivedProject({ project }: { project: Project }) {
  const url = urlFor(project.link);

  return (
    <article className={styles.project}>
      <div className={styles.title}>
        {project.thumbnail && (
          <SafeImage
            src={project.thumbnail}
            alt=""
            width={60}
            height={60}
            fallbackLabel="No image"
            className={styles.thumbnail}
          />
        )}
        <div>
          <h3>{project.title}</h3>
          {url && <p className={styles.status}>{url.hostname}</p>}
        </div>
      </div>
      <div className={styles.copy}>
        {project.description && <p>{project.description}</p>}
        {project.tech.length > 0 && <p className={styles.tools}>{project.tech.join(", ")}</p>}
      </div>
    </article>
  );
}

export default async function Projects() {
  const projects = await fetchProjects().catch(() => null);
  if (!projects) {
    return (
      <p className="status-message" role="alert">
        I couldn’t load the project list. Try again later or{" "}
        <a className={styles.github} href="https://github.com/RimunAce">browse GitHub</a>.
      </p>
    );
  }
  if (!projects.length) {
    return <p className="status-message">I haven’t posted any projects here yet.</p>;
  }
  const current = projects.filter((project) => project.status !== "Archived");
  const archived = projects.filter((project) => project.status === "Archived");
  const releases = await releasesFor(current);
  return (
    <div className={styles.list}>
      {current.length > 0 && (
        <ProjectIndex items={current.map(({ title, description, status, tech, link, thumbnail }) => {
          const href = urlFor(link)?.href;
          const release = releases.find(({ repo }) => repository(repo) === href);
          const explain = title === "EXTRASAUCE" && description.startsWith("Imagine doing");
          return {
            title, status, tech, thumbnail, href,
            description: explain ? `Share files for up to 24 hours. ${description}` : description,
            featured: !!release && release === releases[0],
            release: release ? `${href}/releases` : undefined,
          };
        })} />
      )}
      {archived.length > 0 && (
        <details className="disclosure">
          <summary>Archived projects ({archived.length})</summary>
          {archived.map((project) => <ArchivedProject key={project.title} project={project} />)}
        </details>
      )}
      {releases.length > 0 && (
        <div className={styles.releases}>
          <h3>Recently shipped</h3>
          {releases.slice(0, 2).map(({ repo, tag, date }) => (
            <a key={repo} href={`${repository(repo)}/releases/tag/${encodeURIComponent(tag)}`}>
              <span>{current.find(p => p.link === repository(repo))?.title} {tag} <span aria-hidden="true">↗</span></span>
              <time dateTime={date}>{calendar.format(new Date(date))}</time>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
