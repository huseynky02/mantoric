import { db } from "../../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Test database connection
    const result = await db.execute("SELECT sqlite_version() as version");
    const version = result.rows[0]?.version;

    // Count users in database
    const usersResult = await db.execute("SELECT COUNT(*) as count FROM users");
    const userCount = usersResult.rows[0]?.count || 0;

    // Get sample user data
    const sampleUsers = await db.execute("SELECT alias, status, email FROM users LIMIT 3");

    return NextResponse.json({
      success: true,
      database: "Turso",
      version,
      userCount,
      sampleUsers: sampleUsers.rows,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Database test error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
