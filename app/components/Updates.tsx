import { fetchUpdates, type Update } from "../lib/content";
import styles from "./journal.module.css";

function Entry({ entry }: { entry: Update }) {
  return (
    <article className={styles.entry}>
      <div className={styles.stamp}>{entry.date} <span>{entry.time}</span></div>
      <p>{entry.content}</p>
    </article>
  );
}

export default async function Updates() {
  const entries = await fetchUpdates().catch(() => null);
  if (!entries) {
    return <p className="status-message" role="alert">I couldn’t load the diary. Try again later.</p>;
  }
  if (!entries.length) {
    return <p className="status-message">I haven’t written my first entry yet.</p>;
  }

  const [latest, ...older] = entries;
  return (
    <div className={styles.diary}>
      <Entry entry={latest} />
      {older.length > 0 && (
        <details className="disclosure">
          <summary>Earlier entries</summary>
          {older.map((entry) => <Entry key={`${entry.date}-${entry.time}-${entry.content.slice(0, 24)}`} entry={entry} />)}
        </details>
      )}
    </div>
  );
}
