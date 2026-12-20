import { Query } from "appwrite";
import { APPWRITE_DATABASE_ID, getTablesDB, TABLES } from "../../lib/appwrite";

export const dynamic = "force-dynamic";

async function checkTable(tableId: string, order: string) {
  try {
    const { rows } = await getTablesDB().listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId,
      queries: [order, Query.select(["$id"]), Query.limit(1)],
      total: false,
      ttl: 0,
    });
    if (rows.length) return true;
    console.error("Appwrite health check: empty table", { tableId });
  } catch {
    console.error("Appwrite health check: read failed", { tableId });
  }
  return false;
}

export async function GET() {
  const checks = await Promise.all([
    checkTable(TABLES.projects, Query.orderAsc("sortKey")),
    checkTable(TABLES.updates, Query.orderDesc("sortKey")),
  ]);
  const ok = checks.every(Boolean);
  return Response.json({ ok }, {
    status: ok ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
