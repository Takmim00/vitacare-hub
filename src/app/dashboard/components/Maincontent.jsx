"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import axios from "axios";
import {
  Ambulance,
  Calendar,
  Droplet,
  Stethoscope,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function MainContent({ user }) {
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
      value: counts.doctors,
      icon: Stethoscope,
      href: "/alldoctor",
    },
    {
      title: "Active Ambulances",
      value: counts.ambulances,
      icon: Ambulance,
      href: "/ambulance",
    },
    {
      title: "Blood Requests",
      value: counts.bloodPosts,
      icon: Droplet,
      href: "/all-blood-post",
    },
    {
      title: "Appointments",
      value: counts.appointments,
      icon: Calendar,
      href: "/dashboard/user",
    },
    {
      title: "Registered Users",
      value: counts.users,
      icon: Users,
      href: "/dashboard/admin/manageUser",
    },
  ];

  return (
    <div className="space-y-8 p-2 md:p-4">
      <div className="rounded-xl bg-slate-900 p-6 md:p-8 text-white">
        <p className="text-xs uppercase tracking-wider text-teal-400 font-semibold">
          VitaCare Hub Dashboard
        </p>
        <h1 className="text-2xl md:text-3xl font-bold mt-1">
          Welcome back{user?.displayName ? `, ${user.displayName}` : ""}
        </h1>
        <p className="text-slate-300 text-sm mt-1.5">
          Manage your appointments, emergency transport, blood requests, and platform data from one place.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading overview..." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <Link key={c.title} href={c.href}>
                <Card className="rounded-xl border-slate-200 shadow-none hover:shadow-md transition-shadow cursor-pointer h-full">
                  <CardHeader className="pb-2 flex flex-row items-center justify-between">
                    <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      {c.title}
                    </CardTitle>
                    <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-slate-900">
                      {c.value}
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
