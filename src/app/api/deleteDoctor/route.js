import { authOptions } from "@/app/(app)/api/auth/[...nextauth]/route";
import { createDBConn } from "@/lib/createDBConn";
import Doctor from "@/schemas/doctorSchema";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function DELETE(req) {
  try {
    const session = await getServerSession(authOptions);
    if (session?.user?.userType !== "admin") {
      return NextResponse.json(
        { message: "Forbidden: Admin access required" },
        { status: 403 }
      );
    }

    const doctorID = req.nextUrl.searchParams.get("query") || "";
    if (!doctorID) {
      return NextResponse.json(
        { message: "Doctor ID is required" },
        { status: 400 }
      );
    }

    await createDBConn();
    const deleted = await Doctor.findByIdAndDelete(doctorID);
    if (!deleted) {
      return NextResponse.json(
        { message: "Doctor not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Doctor deleted successfully" });
  } catch (err) {
    console.error("DELETE /api/deleteDoctor error:", err);
    return NextResponse.json(
      { message: "Failed to delete doctor" },
      { status: 500 }
    );
  }
}
