import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const clerkId = searchParams.get("clerkId");

  if (!clerkId) {
    return NextResponse.json({ hasUser: false, status: null, rejectionReason: null, hasSelectedName: false });
  }

  try {
    // Try with all columns
    const result = await db.execute({
      sql: "SELECT status, rejection_reason, has_selected_name FROM users WHERE clerk_id = ?",
      args: [clerkId],
    });
    
    const user = result.rows[0];
    if (user) {
      return NextResponse.json({
        hasUser: true,
        status: user.status,
        rejectionReason: user.rejection_reason || null,
        hasSelectedName: Boolean(user.has_selected_name),
      });
    }
    
    return NextResponse.json({ hasUser: false, status: null, rejectionReason: null, hasSelectedName: false });
  } catch (e: any) {
    // If columns don't exist, fallback
    const errorMsg = e?.message || String(e);
    if (errorMsg.includes("no such column") || errorMsg.includes("rejection_reason") || errorMsg.includes("has_selected_name")) {
      try {
        const result = await db.execute({
          sql: "SELECT status FROM users WHERE clerk_id = ?",
          args: [clerkId],
        });
        
        const user = result.rows[0];
        if (user) {
          return NextResponse.json({
            hasUser: true,
            status: user.status,
            rejectionReason: null,
            hasSelectedName: true, // Assume true for backwards compatibility
          });
        }
      } catch (e2) {
        console.error("Fallback API error:", e2);
      }
    }
    console.error("API error:", e);
    return NextResponse.json({ hasUser: false, status: null, rejectionReason: null, hasSelectedName: false });
  }
}
