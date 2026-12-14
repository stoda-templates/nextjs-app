import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";

const LOOPBACK = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

// DATABASE_URL, handed to pg unchanged. Off this computer the server's certificate must be verified, name and chain:
// sslmode=verify-full, with the CA from Node's store plus NODE_EXTRA_CA_CERTS. The error never quotes the URL.
function databaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const parsed = new URL(url);
  // pg lets a host query parameter override the host before the path, which would dodge the check below.
  if (parsed.searchParams.has("host") || parsed.searchParams.has("hostaddr")) {
    throw new Error("DATABASE_URL must name its host only before the path");
  }
  if (!LOOPBACK.has(parsed.hostname) && parsed.searchParams.get("sslmode") !== "verify-full") {
    throw new Error("DATABASE_URL must use sslmode=verify-full for a database off this computer");
  }
  return url;
}

const cache = globalThis as unknown as { stodaDb?: PrismaClient };

// The Prisma client, created on first use, so importing this file (as next build does) needs no database.
export function db(): PrismaClient {
  cache.stodaDb ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString: databaseUrl(), connectionTimeoutMillis: 5000 }),
  });
  return cache.stodaDb;
}
