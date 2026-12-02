import { createDBConn } from "@/lib/createDBConn";
import Blood from "@/schemas/bloodSchema";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await createDBConn();

    const bloodInfo = await req.json();
    const newBloodInfo = new Blood({
      ...bloodInfo,
      contactEmail: (bloodInfo.contactEmail || "").trim().toLowerCase(),
      postedAt: bloodInfo.postedAt || Date.now(),
      isDonate: false,
    });
    const saved = await newBloodInfo.save();

    return NextResponse.json(
      {
        message: "Blood request posted successfully",
        post: saved,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/addBloodPost error:", err);
    return NextResponse.json(
      { message: err.message || "Failed to post blood request" },
      { status: 400 }
    );
  }
}
