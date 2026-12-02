import { authOptions } from "@/app/(app)/api/auth/[...nextauth]/route";
import { createDBConn } from "@/lib/createDBConn";
import User from "@/schemas/userSchema";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await createDBConn();

    if (session.user.userType === "admin") {
      const allUsers = await User.find({}).select("-password").lean();
      return NextResponse.json(allUsers);
    }

    const self = await User.find({ email: session.user.email })
      .select("-password")
      .lean();
    return NextResponse.json(self);
  } catch (err) {
    console.error("GET /api/getAllUsers error:", err);
    return NextResponse.json(
      { message: "Failed to fetch users" },
      { status: 500 }
    );
  }
}
