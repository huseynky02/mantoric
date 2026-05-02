import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const clerkId = searchParams.get("clerkId");

  if (!clerkId) {
    return NextResponse.json({ error: "Missing clerkId" }, { status: 400 });
  }

  try {
    const result = await db.execute({
      sql: `SELECT 
        alias, name_prefix, name_middle, name_suffix,
        email, occupation, age, activity_hours,
        tier, respect_points, status,
        bio_goal, bio_toxic, bio_value,
        created_at
      FROM users WHERE clerk_id = ?`,
      args: [clerkId],
    });

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ user: result.rows[0] });
  } catch (e) {
    console.error("Profile fetch error:", e);
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 }
    );
  }
}
