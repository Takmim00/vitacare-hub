import { createDBConn } from "@/lib/createDBConn";
import BloodDonation from "@/schemas/bloodDonationSchema";
import Blood from "@/schemas/bloodSchema";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await createDBConn();
    const donations = await BloodDonation.find({})
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json(donations);
  } catch (err) {
    console.error("GET /api/donateBlood error:", err);
    return NextResponse.json(
      { message: "Failed to fetch blood donations" },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    await createDBConn();

    const donation = await BloodDonation.create(body);
    if (body.bloodPostId) {
      await Blood.findByIdAndUpdate(body.bloodPostId, { isDonate: true });
    }

    return NextResponse.json(
      { message: "Blood donation registered successfully!", donation },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/donateBlood error:", err);
    return NextResponse.json(
      { message: err.message || "Failed to register blood donation" },
      { status: 500 }
    );
  }
}
