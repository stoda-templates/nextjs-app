import path from "node:path";
import { defineConfig } from "prisma/config";

// Reads DATABASE_URL from the environment only, and loads no .env: locally the plugin's container sets it, and on
// Stoda only what Stoda sets is seen. The build has no DATABASE_URL, and prisma generate needs none. Stoda copies
// this file alone, so it imports nothing from the app.
//
// Prisma's migration engine ignores sslmode=verify-full and would accept any certificate (ADR-035 Decision 6, tested
// by the plugin's test-db-step). So for verify-full it gets the same check in its own spelling: sslmode=require,
// sslaccept=strict (chain and host name), and SSL_CERT_FILE set to the absolute path of the CA bundle in
// NODE_EXTRA_CA_CERTS, so the engine's OpenSSL trusts that bundle in place of its default store. Not sslcert: the
// engine trusts only the first certificate of an sslcert file, and Stoda's RDS bundle holds many roots (STO-2222).
const LOOPBACK = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

// Off this computer the URL must be verify-full, as lib/db.ts requires; the error never quotes the URL.
function engineUrl(url: string | undefined): string {
  if (!url) return "";
  const parsed = new URL(url);
  if (parsed.searchParams.has("host") || parsed.searchParams.has("hostaddr")) {
    throw new Error("DATABASE_URL must name its host only before the path");
  }
  if (parsed.searchParams.get("sslmode") !== "verify-full") {
    if (LOOPBACK.has(parsed.hostname)) return url;
    throw new Error("DATABASE_URL must use sslmode=verify-full for a database off this computer");
  }
  parsed.searchParams.set("sslmode", "require");
  parsed.searchParams.set("sslaccept", "strict");
  const ca = process.env.NODE_EXTRA_CA_CERTS;
  if (ca) process.env.SSL_CERT_FILE = path.resolve(ca);
  return parsed.toString();
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: engineUrl(process.env.DATABASE_URL) },
});
