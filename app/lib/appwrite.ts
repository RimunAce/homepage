import { Client, TablesDB } from "appwrite";

const ENDPOINT =
  process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ?? "https://syd.cloud.appwrite.io/v1";
const PROJECT_ID = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? "";

export const APPWRITE_DATABASE_ID =
  process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID ?? "homepage";

export const TABLES = {
  updates: "updates",
  projects: "projects",
  news: "news",
} as const;

let client: Client | null = null;

function getAppwriteClient(): Client {
  if (!client) {
    client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID);
  }
  return client;
}

export function getTablesDB(): TablesDB {
  return new TablesDB(getAppwriteClient());
}
