import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "../../../lib/db";

export async function GET(req: NextRequest) {
  const { userId } = await auth();

  // Only founder can access
  if (!userId || userId !== process.env.FOUNDER_CLERK_ID) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await db.execute(
      "SELECT * FROM users ORDER BY created_at DESC"
    );

    return NextResponse.json({ users: result.rows });
  } catch (e) {
    console.error("All users fetch error:", e);
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}
