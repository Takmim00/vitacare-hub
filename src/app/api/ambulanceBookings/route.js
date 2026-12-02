import { createDBConn } from "@/lib/createDBConn";
import AmbulanceBooking from "@/schemas/ambulanceBookingSchema";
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
      ? { userEmail: { $regex: new RegExp(`^${escapeRegex(email)}$`, "i") } }
      : {};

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

    const normalizedBody = {
      ...body,
      userEmail: (body.userEmail || "").trim().toLowerCase(),
    };

    const booking = await AmbulanceBooking.create(normalizedBody);
    return NextResponse.json(
      { message: "Ambulance booked successfully", booking },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/ambulanceBookings error:", err);
    return NextResponse.json(
      { message: err.message || "Failed to book ambulance" },
      { status: 400 }
    );
  }
}

export async function PATCH(req) {
  try {
    const { id, status } = await req.json();
    await createDBConn();

    const updated = await AmbulanceBooking.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Ambulance booking updated",
      booking: updated,
    });
  } catch (err) {
    console.error("PATCH /api/ambulanceBookings error:", err);
    return NextResponse.json(
      { message: "Failed to update ambulance booking" },
      { status: 500 }
    );
  }
}
