import { authOptions } from "@/app/(app)/api/auth/[...nextauth]/route";
import { createDBConn } from "@/lib/createDBConn";
import User from "@/schemas/userSchema";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json(
        { message: "Please sign in to change your password." },
        { status: 401 }
      );
    }

    const { currentPassword, newPassword } = await req.json();

    if (!newPassword || typeof newPassword !== "string" || newPassword.length < 6) {
      return NextResponse.json(
        { message: "New password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    await createDBConn();
    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json(
        { message: "User account not found." },
        { status: 404 }
      );
    }

    const isOAuthPlaceholder =
      typeof user.password === "string" &&
      user.password.startsWith("google-oauth-");

    if (!isOAuthPlaceholder) {
      if (!currentPassword || user.password !== currentPassword) {
        return NextResponse.json(
          { message: "Current password is incorrect." },
          { status: 400 }
        );
      }
      if (currentPassword === newPassword) {
        return NextResponse.json(
          { message: "New password must be different from your current password." },
          { status: 400 }
        );
      }
    }

    user.password = newPassword;
    await user.save();

    return NextResponse.json(
      { message: "Password updated successfully!" },
      { status: 200 }
    );
  } catch (err) {
    console.error("POST /api/changePassword error:", err);
    return NextResponse.json(
      { message: "Failed to update password. Please try again." },
      { status: 500 }
    );
  }
}
