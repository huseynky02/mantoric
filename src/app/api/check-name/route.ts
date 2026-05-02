import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/db";

// Check if a name combination is available
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const prefix = searchParams.get("prefix");
  const middle = searchParams.get("middle");
  const suffix = searchParams.get("suffix");

  if (!prefix || !middle || !suffix) {
    return NextResponse.json(
      { error: "Missing name parts" },
      { status: 400 }
    );
  }

  try {
    // Check if this exact combination exists
    const result = await db.execute({
      sql: `SELECT clerk_id FROM users 
            WHERE name_prefix = ? AND name_middle = ? AND name_suffix = ?`,
      args: [prefix, middle, suffix],
    });

    const isAvailable = result.rows.length === 0;

    return NextResponse.json({
      prefix,
      middle,
      suffix,
      full: `${prefix} ${middle} ${suffix}`,
      isAvailable,
    });
  } catch (e) {
    console.error("Check name error:", e);
    return NextResponse.json(
      { error: "Failed to check name availability" },
      { status: 500 }
    );
  }
}
