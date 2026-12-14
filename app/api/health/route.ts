import { connection } from "next/server";
import { db } from "@/lib/db";

// The fleet's health standard, not a Stoda gate (Stoda health-checks /). Dynamic: connection() stops next build from
// prerendering it with no database. It reads no viewer, and each body is a fixed string: no error text, host or URL.
export async function GET() {
  await connection();
  try {
    await db().$queryRaw`SELECT 1`;
    return Response.json({ status: "ok" });
  } catch {
    return Response.json({ status: "unavailable" }, { status: 503 });
  }
}
