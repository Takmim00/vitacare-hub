import { authOptions } from "@/app/(app)/api/auth/[...nextauth]/route";
import { createDBConn } from "@/lib/createDBConn";
import Ambulance from "@/schemas/ambulanceSchema";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (session?.user?.userType !== "admin") {
      return NextResponse.json(
        { message: "Forbidden: Admin access required" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { ambulanceName, ambulanceImage, rentPrice, location, phoneNumber } =
      body;

    await createDBConn();
    const newAmbulance = await Ambulance.create({
      ambulanceName,
      ambulanceImage,
      rentPrice,
      location,
      phoneNumber,
    });

    return NextResponse.json(
      { message: "Ambulance saved successfully", ambulance: newAmbulance },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/addAmbulance error:", err);
    return NextResponse.json(
      { message: err.message || "Failed to save ambulance" },
      { status: 400 }
    );
  }
}
