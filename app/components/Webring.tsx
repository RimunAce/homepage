import Keyring from "./Keyring";
import styles from "./webring.module.css";

const source = "https://raw.githubusercontent.com/xjunko/webrings/master/webring.json";
const fallback = {
  name: "PAKB",
  root: "https://github.com/xjunko/webrings",
  ring: [
    { name: "junko", link: "kafu.ovh" },
    { name: "mystia", link: "mystialorelei.neocities.org" },
    { name: "zavents", link: "zavents.ovh" },
    { name: "respy", link: "respire.my" },
  ],
};

function siteUrl(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return null;
  const address = value.includes("://") ? value : `https://${value.trim()}`;
  if (!URL.canParse(address)) return null;
  const url = new URL(address);
  return url.protocol === "https:" || url.protocol === "http:" ? url : null;
}

async function loadWebring() {
  try {
    const response = await fetch(source, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return fallback;
    const data = await response.json() as typeof fallback;
    if (!Array.isArray(data.ring) || !data.ring.some((item) => item?.name === "respy")) {
      return fallback;
    }
    return {
      name: typeof data.name === "string" && data.name.trim() ? data.name.trim() : fallback.name,
      root: siteUrl(data.root)?.href ?? fallback.root,
      ring: data.ring,
    };
  } catch {
    return fallback;
  }
}

export default async function Webring() {
  const { name, root, ring } = await loadWebring();
  const home = ring.findIndex((member) => member?.name === "respy");
  const neighbours = [...ring.slice(home + 1), ...ring.slice(0, home)].flatMap((member) => {
    const url = siteUrl(member?.link);
    if (!url || typeof member.name !== "string" || !member.name.trim()) return [];
    return [{ name: member.name.trim(), href: url.href, host: url.hostname }];
  });

  return (
    <section id="webring" aria-labelledby="webring-title">
      <Keyring neighbours={neighbours}>
        <div className={styles.heading}>
          <h2 className="section-title" id="webring-title">Webring</h2>
          <a href={root} target="_blank" rel="noopener noreferrer" aria-label={`${name} webring directory`}>
            {name} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </Keyring>
    </section>
  );
}
