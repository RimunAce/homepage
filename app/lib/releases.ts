const published = [
  { repo: "discord.blood", tag: "v0.1.1", date: "2026-12-25T10:18:45Z" },
  { repo: "megu", tag: "v0.4.0", date: "2026-12-18T00:52:45Z" },
  { repo: "VernierDNS", tag: "v2.0.0", date: "2026-12-09T12:31:06Z" },
  { repo: "mcp-six-eyes", tag: "v1.2.1", date: "2026-08-26T16:15:27Z" },
  { repo: "deepseek-chat-exporter", tag: "v1.0.3", date: "2025-10-18T12:59:00Z" },
];

export type Release = typeof published[number];

export function repository(repo: string) {
  return `https://github.com/RimunAce/${repo}`;
}

async function latest(saved: Release): Promise<Release> {
  try {
    const response = await fetch(`https://api.github.com/repos/RimunAce/${saved.repo}/releases/latest`, {
      next: { revalidate: 3600 },
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(3500),
    });
    if (response.ok) {
      const { tag_name: tag, published_at: date } = await response.json();
      if (typeof tag === "string" && tag.trim() && typeof date === "string" && Number.isFinite(Date.parse(date))) {
        return { repo: saved.repo, tag, date };
      }
    }
  } catch {
    // Keep dated links to verified releases when GitHub is unreachable or rate limited.
  }
  return saved;
}

export async function releasesFor(projects: { link: string; status: string }[]) {
  const active = new Set(projects.filter(p => p.status === "Active").map(p => p.link));
  const releases = await Promise.all(published.filter(({ repo }) => active.has(repository(repo))).map(latest));
  return releases.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}
