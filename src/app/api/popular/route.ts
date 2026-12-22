import { db } from "@/db";
import { questionLogs } from "@/db/schema";
import { ENTRY_BY_ID } from "@/data";
import { desc, isNotNull, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

/** Most frequently asked topics (from the question log). */
export async function GET() {
  try {
    const rows = await db
      .select({ entryId: questionLogs.entryId, count: sql<number>`count(*)::int` })
      .from(questionLogs)
      .where(isNotNull(questionLogs.entryId))
      .groupBy(questionLogs.entryId)
      .orderBy(desc(sql`count(*)`))
      .limit(6);

    const topics = rows
      .map((r) => (r.entryId ? ENTRY_BY_ID[r.entryId] : undefined))
      .filter((e): e is NonNullable<typeof e> => Boolean(e))
      .map((e) => ({ id: e.id, title: e.title }));
    return Response.json({ topics });
  } catch {
    return Response.json({ topics: [] });
  }
}
