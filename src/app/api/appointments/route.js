import { createDBConn } from "@/lib/createDBConn";
import Appointment from "@/schemas/appointmentSchema";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    await createDBConn();
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");
    const status = searchParams.get("status");

    const filter = {};
    if (email) filter.email = email;
    if (status) filter.status = status;

    const appointments = await Appointment.find(filter)
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json(appointments);
  } catch (err) {
    console.error("GET /api/appointments error:", err);
    return NextResponse.json(
      { message: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    await createDBConn();

    const appointment = await Appointment.create(body);
    return NextResponse.json(
      { message: "Appointment booked successfully", appointment },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/appointments error:", err);
    return NextResponse.json(
      { message: err.message || "Failed to book appointment" },
      { status: 500 }
    );
  }
}

export async function PATCH(req) {
  try {
    const { id, status } = await req.json();
    await createDBConn();

    const updated = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    if (!updated) {
      return NextResponse.json(
        { message: "Appointment not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Appointment updated",
      appointment: updated,
    });
  } catch (err) {
    console.error("PATCH /api/appointments error:", err);
    return NextResponse.json(
      { message: "Failed to update appointment" },
      { status: 500 }
    );
  }
}
