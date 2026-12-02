import { createDBConn } from "@/lib/createDBConn";
import Review from "@/schemas/reviewSchema";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await createDBConn();
    const reviews = await Review.find({}).sort({ _id: -1 }).lean();
    return NextResponse.json(reviews);
  } catch (err) {
    console.error("GET /api/getAllReviews error:", err);
    return NextResponse.json(
      { message: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}
