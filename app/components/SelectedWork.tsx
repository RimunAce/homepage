import Link from "next/link";
import { greenMilesUrl, work, workIds, type WorkId } from "../lib/work";
import Terrain from "./Terrain";
import { AirChart, CampusMap, Dashboard } from "./WorkPreviews";
import styles from "./selected-work.module.css";

function Sabah() {
  return (
    <div className={styles.landscape}>
      <div>
        <h2 id="work-title" className="section-title">Selected work</h2>
        <p className={styles.degree}>I have a degree in Tropical Forestry (Technology &amp; Industries).</p>
        <p>
          In Sabah, I work with government teams on air quality and environmental
          reporting. With UMS EcoCampus, I get to ask a different question:
          how far is that walk across campus, really?
        </p>
      </div>
      <Terrain />
    </div>
  );
}

export function WorkPreview({ id }: { id: WorkId }) {
  if (id === "aquams") return <AirChart />;
  if (id === "greenmiles") return <CampusMap />;
  return <Dashboard id="compliance-system" />;
}

export function WorkLinks({ id, details = false }: { id: WorkId; details?: boolean }) {
  return (
    <div className={styles.links}>
      {id === "aquams" && <Dashboard id={id} />}
      {id === "greenmiles" && (
        <a href={greenMilesUrl}>Visit GreenMiles <span aria-hidden="true">↗</span></a>
      )}
      {!details && (
        <Link href={`/work/${id}`} aria-label={`Read the ${work[id].name} case study`}>Case study</Link>
      )}
    </div>
  );
}

export default function SelectedWork() {
  return (
    <>
      <Sabah />
      <div className={styles.spread}>
        {workIds.map((id) => {
          const entry = work[id];
          return (
            <article key={id} id={id} className={id === "greenmiles" ? styles.campus : styles.project}>
              <div className={styles.description}>
                <h3>{entry.name}</h3>
                <p className={styles.subtitle}>{entry.subtitle}</p>
                <p>{entry.summary}</p>
                <WorkLinks id={id} />
              </div>
              <WorkPreview id={id} />
            </article>
          );
        })}
      </div>
    </>
  );
}
