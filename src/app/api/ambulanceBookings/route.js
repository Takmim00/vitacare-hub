import { createDBConn } from "@/lib/createDBConn";
import AmbulanceBooking from "@/schemas/ambulanceBookingSchema";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    await createDBConn();
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");
    const filter = email ? { userEmail: email } : {};

    const bookings = await AmbulanceBooking.find(filter)
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json(bookings);
  } catch (err) {
    console.error("GET /api/ambulanceBookings error:", err);
    return NextResponse.json(
      { message: "Failed to fetch ambulance bookings" },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    await createDBConn();

    const booking = await AmbulanceBooking.create(body);
    return NextResponse.json(
      { message: "Ambulance booked successfully", booking },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/ambulanceBookings error:", err);
    return NextResponse.json(
      { message: err.message || "Failed to book ambulance" },
      { status: 500 }
    );
  }
}
