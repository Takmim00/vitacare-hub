import { authOptions } from "@/app/(app)/api/auth/[...nextauth]/route";
import { createDBConn } from "@/lib/createDBConn";
import User from "@/schemas/userSchema";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

const ALLOWED_ROLES = ["general", "doctor", "admin"];

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (session?.user?.userType !== "admin") {
      return NextResponse.json(
        { message: "Forbidden: Admin access required" },
        { status: 403 }
      );
    }

    const { id, userType } = await req.json();
    if (!id || !ALLOWED_ROLES.includes(userType)) {
      return NextResponse.json(
        { message: "Valid user ID and role are required" },
        { status: 400 }
      );
    }

    await createDBConn();
    const updated = await User.findByIdAndUpdate(
      id,
      { userType },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updated) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "User role updated successfully",
      user: updated,
    });
  } catch (err) {
    console.error("POST /api/updateUserRole error:", err);
    return NextResponse.json(
      { message: "Failed to update user role" },
      { status: 500 }
    );
  }
}
