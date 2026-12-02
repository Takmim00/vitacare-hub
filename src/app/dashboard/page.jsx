"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import axios from "axios";
import {
  Ambulance,
  ArrowUpRight,
  Calendar,
  Droplet,
  Stethoscope,
  Users,
} from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function DashboardHomePage() {
  const { data: session } = useSession();
  const [counts, setCounts] = useState({
    doctors: 0,
    ambulances: 0,
    bloodPosts: 0,
    appointments: 0,
    users: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [d, a, b, ap, u] = await Promise.allSettled([
          axios.get("/api/getAllDoctors"),
          axios.get("/api/getAllAmbulances"),
          axios.get("/api/allBloodPosts"),
          axios.get("/api/appointments"),
          axios.get("/api/getAllUsers"),
        ]);
        setCounts({
          doctors: d.status === "fulfilled" && Array.isArray(d.value.data) ? d.value.data.length : 0,
          ambulances: a.status === "fulfilled" && Array.isArray(a.value.data) ? a.value.data.length : 0,
          bloodPosts: b.status === "fulfilled" && Array.isArray(b.value.data) ? b.value.data.length : 0,
          appointments: ap.status === "fulfilled" && Array.isArray(ap.value.data) ? ap.value.data.length : 0,
          users: u.status === "fulfilled" && Array.isArray(u.value.data) ? u.value.data.length : 0,
        });
      } catch (err) {
        console.error("Error loading dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  const cards = [
    {
      title: "Verified Doctors",
      subtitle: "Active specialists available",
      value: counts.doctors,
      icon: Stethoscope,
      href: "/alldoctor",
    },
    {
      title: "Active Ambulances",
      subtitle: "24/7 dispatch fleet units",
      value: counts.ambulances,
      icon: Ambulance,
      href: "/ambulance",
    },
    {
      title: "Blood Requests",
      subtitle: "Community blood posts",
      value: counts.bloodPosts,
      icon: Droplet,
      href: "/all-blood-post",
    },
    {
      title: "Appointments",
      subtitle: "Booked consultations",
      value: counts.appointments,
      icon: Calendar,
      href: "/dashboard/user",
    },
    {
      title: "Registered Users",
      subtitle: "Patients, doctors & admins",
      value: counts.users,
      icon: Users,
      href: "/dashboard/admin/manageUser",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="rounded-xl bg-slate-900 p-6 md:p-8 text-white">
        <p className="text-xs uppercase tracking-wider text-teal-400 font-semibold">
          VitaCare Hub Dashboard
        </p>
        <h1 className="text-2xl md:text-3xl font-bold mt-1">
          Welcome back{session?.user?.displayName ? `, ${session.user.displayName}` : ""}
        </h1>
        <p className="text-slate-300 text-sm mt-1.5 max-w-2xl">
          Manage your appointments, emergency ambulance bookings, blood requests, and platform overview from one clean workspace.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading overview..." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <Link key={c.title} href={c.href} className="group block">
                <Card className="rounded-xl bg-white border border-slate-200 shadow-none hover:shadow-md hover:border-teal-200 transition-all h-full">
                  <CardHeader className="pb-2 flex flex-row items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-teal-700 transition-colors" />
                  </CardHeader>
                  <CardContent className="pt-2">
                    <p className="text-3xl font-bold text-slate-900">
                      {c.value}
                    </p>
                    <CardTitle className="text-sm font-semibold text-slate-800 mt-1">
                      {c.title}
                    </CardTitle>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {c.subtitle}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
