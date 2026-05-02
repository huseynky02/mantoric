import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "../../../lib/db";

// Save user's selected name
export async function POST(req: NextRequest) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { prefix, middle, suffix } = body;

    if (!prefix || !middle || !suffix) {
      return NextResponse.json(
        { error: "Missing name parts" },
        { status: 400 }
      );
    }

    // Double-check availability (race condition protection)
    const checkResult = await db.execute({
      sql: `SELECT clerk_id FROM users 
            WHERE name_prefix = ? AND name_middle = ? AND name_suffix = ?`,
      args: [prefix, middle, suffix],
    });

    if (checkResult.rows.length > 0) {
      return NextResponse.json(
        { error: "Name combination already taken" },
        { status: 409 }
      );
    }

    // Update user with name parts and mark as selected
    const fullAlias = `${prefix} ${middle} ${suffix}`;
    
    await db.execute({
      sql: `UPDATE users 
            SET name_prefix = ?, 
                name_middle = ?, 
                name_suffix = ?, 
                alias = ?,
                has_selected_name = 1 
            WHERE clerk_id = ?`,
      args: [prefix, middle, suffix, fullAlias, userId],
    });

    return NextResponse.json({
      success: true,
      prefix,
      middle,
      suffix,
      full: fullAlias,
    });
  } catch (e) {
    console.error("Save name error:", e);
    return NextResponse.json(
      { error: "Failed to save name" },
      { status: 500 }
    );
  }
}
