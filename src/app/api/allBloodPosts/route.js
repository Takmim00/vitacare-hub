import { createDBConn } from "@/lib/createDBConn";
import Blood from "@/schemas/bloodSchema";
import { NextResponse } from "next/server";

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function GET(req) {
  try {
    await createDBConn();
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email")?.trim();

    const filter = email
      ? {
          contactEmail: {
            $regex: new RegExp(`^${escapeRegex(email)}$`, "i"),
          },
        }
      : {};

    const allBloodPosts = await Blood.find(filter)
      .sort({ postedAt: -1 })
      .lean();

    return NextResponse.json(allBloodPosts);
  } catch (err) {
    console.error("GET /api/allBloodPosts error:", err);
    return NextResponse.json(
      { message: "Failed to fetch blood posts" },
      { status: 500 }
    );
  }
}
