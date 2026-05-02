import { createClient } from "@libsql/client/http";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function migrate() {
  try {
    await db.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        clerk_id TEXT UNIQUE,
        email TEXT,
        alias TEXT,
        avatar_url TEXT,
        full_name TEXT,
        birth_date TEXT,
        belief_system TEXT,
        expertise TEXT,
        daily_activity_hours TEXT,
        reading_habit TEXT,
        motivation TEXT,
        contribution TEXT,
        self_intro TEXT,
        will_emotion TEXT,
        faith_defense TEXT,
        occupation TEXT,
        age INTEGER,
        activity_hours TEXT,
        bio_goal TEXT,
        bio_toxic TEXT,
        bio_value TEXT,
        status TEXT CHECK(status IN ('pending', 'active', 'rejected')),
        tier TEXT CHECK(tier IN ('lobby', 'plus', 'elite')),
        respect_points INTEGER DEFAULT 0,
        rejection_reason TEXT,
        name_prefix TEXT,
        name_middle TEXT,
        name_suffix TEXT,
        has_selected_name INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("Users table created or already exists.");

    // Migration: Add new columns if they don't exist
    const columnsToAdd = [
      { name: "rejection_reason", type: "TEXT" },
      { name: "name_prefix", type: "TEXT" },
      { name: "name_middle", type: "TEXT" },
      { name: "name_suffix", type: "TEXT" },
      { name: "has_selected_name", type: "INTEGER DEFAULT 0" },
      { name: "full_name", type: "TEXT" },
      { name: "birth_date", type: "TEXT" },
      { name: "belief_system", type: "TEXT" },
      { name: "expertise", type: "TEXT" },
      { name: "daily_activity_hours", type: "TEXT" },
      { name: "reading_habit", type: "TEXT" },
      { name: "motivation", type: "TEXT" },
      { name: "contribution", type: "TEXT" },
      { name: "self_intro", type: "TEXT" },
      { name: "will_emotion", type: "TEXT" },
      { name: "faith_defense", type: "TEXT" }
    ];

    for (const col of columnsToAdd) {
      try {
        await db.execute(`ALTER TABLE users ADD COLUMN ${col.name} ${col.type};`);
        console.log(`Added ${col.name} column.`);
      } catch (e) {
        // Column might already exist, ignore error
      }
    }
    console.log("Migration completed successfully!");
  } catch(e) {
    console.error("Migration error: ", e);
    process.exit(1);
  }
}

migrate();
