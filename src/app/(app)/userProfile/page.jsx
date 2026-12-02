"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import {
  Ambulance,
  Calendar,
  Droplet,
  LayoutDashboard,
  Mail,
  ShieldCheck,
  Stethoscope,
  User,
} from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function UserProfile() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <LoadingSpinner fullScreen label="Loading your profile..." />;
  }

  const user = session?.user;
  const displayName = user?.displayName || user?.name || "VitaCare Member";
  const email = user?.email || "Not provided";
  const role = user?.userType || "general";
  const roleLabel =
    role === "admin" ? "Administrator" : role === "doctor" ? "Doctor" : "Patient";

  const initials = displayName
    .replace(/[^a-zA-Z\s]/g, "")
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-[80vh] bg-slate-50/70 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Profile Header Card */}
        <Card className="overflow-hidden border border-slate-200 shadow-none rounded-2xl bg-white">
          <div className="h-32 bg-slate-900 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-teal-900/70" />
          </div>

          <CardContent className="px-6 sm:px-8 pb-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 relative z-10">
              <div className="flex items-end gap-4">
                <div className="h-24 w-24 rounded-2xl border-4 border-white bg-teal-700 text-white text-2xl font-bold flex items-center justify-center shadow-sm shrink-0">
                  {initials || "V"}
                </div>
                <div className="pb-1">
                  <h1 className="text-2xl font-bold text-slate-900">
                    {displayName}
                  </h1>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className="bg-teal-50 text-teal-800 border border-teal-200 font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                      {roleLabel}
                    </Badge>
                    <span className="text-xs text-slate-500">VitaCare Hub Account</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2.5">
                <Link href="/dashboard">
                  <Button className="bg-teal-700 hover:bg-teal-800 text-white rounded-lg cursor-pointer">
                    <LayoutDashboard className="w-4 h-4 mr-1.5" />
                    Dashboard
                  </Button>
                </Link>
                <Link href="/dashboard/user">
                  <Button variant="outline" className="rounded-lg border-slate-200 cursor-pointer">
                    <Calendar className="w-4 h-4 mr-1.5" />
                    My Bookings
                  </Button>
                </Link>
              </div>
            </div>

            {/* Account Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-100">
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 flex items-start gap-3">
                <div className="h-10 w-10 rounded-lg bg-white border border-slate-200 text-teal-700 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                    Full Name
                  </p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {displayName}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 flex items-start gap-3">
                <div className="h-10 w-10 rounded-lg bg-white border border-slate-200 text-teal-700 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                    Email Address
                  </p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5 truncate">
                    {email}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/alldoctor">
            <Card className="bg-white border border-slate-200 shadow-none hover:shadow-sm hover:border-teal-200 transition-all rounded-xl cursor-pointer">
              <CardContent className="p-5 flex items-center gap-3.5">
                <div className="h-10 w-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-slate-900">Find a Doctor</p>
                  <p className="text-xs text-slate-500">Book consultation</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/ambulance">
            <Card className="bg-white border border-slate-200 shadow-none hover:shadow-sm hover:border-teal-200 transition-all rounded-xl cursor-pointer">
              <CardContent className="p-5 flex items-center gap-3.5">
                <div className="h-10 w-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <Ambulance className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-slate-900">Book Ambulance</p>
                  <p className="text-xs text-slate-500">24/7 emergency dispatch</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/blood">
            <Card className="bg-white border border-slate-200 shadow-none hover:shadow-sm hover:border-teal-200 transition-all rounded-xl cursor-pointer">
              <CardContent className="p-5 flex items-center gap-3.5">
                <div className="h-10 w-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <Droplet className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-slate-900">Blood Request</p>
                  <p className="text-xs text-slate-500">Post or donate blood</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
