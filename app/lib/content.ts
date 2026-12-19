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
    logger.error(`Failed to read Appwrite table "${table}":`, error);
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
