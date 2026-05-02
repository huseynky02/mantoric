import { createClient } from "@libsql/client/http";

// Turso HTTP client (WebAssembly tabanlı - Windows/Edge uyumlu)
// Geliştirme ortamında TURSO_DATABASE_URL ve TURSO_AUTH_TOKEN .env.local'dan okunmalı
export const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
});
