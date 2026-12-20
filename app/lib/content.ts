import { Query } from "appwrite";
import {
  APPWRITE_DATABASE_ID,
  TABLES,
  getTablesDB,
} from "./appwrite";
import { logger } from "./logger";

export interface Update {
  date: string;
  time: string;
  content: string;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  status: string;
  link: string;
  date: string;
  thumbnail: string;
}

type Row = Record<string, unknown>;

const ROWS_PER_PAGE = 100;

async function listRows(
  table: string,
  queries: string[] = []
): Promise<Row[]> {
  const tablesDB = getTablesDB();
  const rows: Row[] = [];

  for (let offset = 0; ; offset += ROWS_PER_PAGE) {
    const result = await tablesDB.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: table,
      queries: [...queries, Query.limit(ROWS_PER_PAGE), Query.offset(offset)],
      total: false,
    });
    const page = result.rows as Row[];
    rows.push(...page);

    if (page.length < ROWS_PER_PAGE) {
      return rows;
    }
  }
}

async function readTable<T>(
  table: string,
  queries: string[],
  map: (row: Row) => T
): Promise<T[]> {
  try {
    const rows = await listRows(table, queries);
    return rows.map(map);
  } catch (error) {
    if (process.env.NODE_ENV === "production") {
      console.error("Appwrite read failed", { table });
    } else {
      logger.error(`Failed to read Appwrite table "${table}":`, error);
    }
    throw error;
  }
}

export function fetchUpdates(): Promise<Update[]> {
  return readTable(
    TABLES.updates,
    [Query.orderDesc("sortKey")],
    (row) => ({
      date: String(row.date ?? ""),
      time: String(row.time ?? ""),
      content: String(row.content ?? ""),
    })
  );
}

export interface NewsHeadline {
  title: string;
  link: string;
  source: string;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function decodeNewsText(value: string): string {
  const decoded = value
    .replace(/&#(\d+);/g, (entity, code) => {
      const point = Number(code);
      return point > 0 && point < 0x110000 ? String.fromCodePoint(point) : entity;
    })
    .replace(/&#x([0-9a-f]+);/gi, (entity, hex) => {
      const point = Number.parseInt(hex, 16);
      return point > 0 && point < 0x110000 ? String.fromCodePoint(point) : entity;
    })
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&nbsp;/gi, " ");
  return decoded.trim();
}

export function fetchNews(): Promise<NewsHeadline[]> {
  return readTable(
    TABLES.news,
    [Query.orderDesc("publishedAt")],
    (row) => ({
      title: decodeNewsText(text(row.headline)),
      link: decodeNewsText(text(row.href)),
      source: decodeNewsText(text(row.channel)),
    })
  ).then((items) => {
    const seen = new Set<string>();
    return items.filter((item) => {
      if (!item.title || !item.source || !/^https?:\/\//i.test(item.link)) return false;
      if (seen.has(item.title)) return false;
      seen.add(item.title);
      return true;
    });
  });
}

export function fetchProjects(): Promise<Project[]> {
  return readTable(
    TABLES.projects,
    [Query.orderAsc("sortKey")],
    (row) => ({
      title: String(row.title ?? ""),
      description: String(row.description ?? ""),
      tech: Array.isArray(row.tech)
        ? row.tech.filter((value): value is string => typeof value === "string")
        : [],
      status: String(row.status ?? ""),
      link: String(row.link ?? ""),
      date: String(row.date ?? ""),
      thumbnail: String(row.thumbnail ?? ""),
    })
  );
}
