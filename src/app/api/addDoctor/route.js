import { authOptions } from "@/app/(app)/api/auth/[...nextauth]/route";
import { createDBConn } from "@/lib/createDBConn";
import Doctor from "@/schemas/doctorSchema";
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

    await createDBConn();
    const body = await req.json();
    const { name, category, degree, gender, hospital, imageLink, location } =
      body;

    const newDoctor = await Doctor.create({
      name,
      category,
      degree,
      gender,
      hospital,
      imageLink,
      location,
    });

    return NextResponse.json(
      { message: "Doctor added successfully", doctor: newDoctor },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/addDoctor error:", err);
    return NextResponse.json(
      { message: err.message || "Failed to add doctor" },
      { status: 400 }
    );
  }
}

export async function PATCH(req) {
  try {
    const session = await getServerSession(authOptions);
    if (session?.user?.userType !== "admin") {
      return NextResponse.json(
        { message: "Forbidden: Admin access required" },
        { status: 403 }
      );
    }

    await createDBConn();
    const body = await req.json();
    const id = body._id || body.id;
    if (!id) {
      return NextResponse.json(
        { message: "Doctor ID is required" },
        { status: 400 }
      );
    }

    const updateFields = {};
    for (const key of [
      "name",
      "category",
      "degree",
      "gender",
      "hospital",
      "imageLink",
      "location",
    ]) {
      if (body[key] !== undefined && body[key] !== "") {
        updateFields[key] = body[key];
      }
    }

    const updated = await Doctor.findByIdAndUpdate(id, updateFields, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return NextResponse.json(
        { message: "Doctor not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Doctor updated successfully",
      doctor: updated,
    });
  } catch (err) {
    console.error("PATCH /api/addDoctor error:", err);
    return NextResponse.json(
      { message: err.message || "Failed to update doctor" },
      { status: 400 }
    );
  }
}
