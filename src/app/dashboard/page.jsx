"use client";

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
          doctors:
            d.status === "fulfilled" && Array.isArray(d.value.data)
              ? d.value.data.length
              : 0,
          ambulances:
            a.status === "fulfilled" && Array.isArray(a.value.data)
              ? a.value.data.length
              : 0,
          bloodPosts:
            b.status === "fulfilled" && Array.isArray(b.value.data)
              ? b.value.data.length
              : 0,
          appointments:
            ap.status === "fulfilled" && Array.isArray(ap.value.data)
              ? ap.value.data.length
              : 0,
          users:
            u.status === "fulfilled" && Array.isArray(u.value.data)
              ? u.value.data.length
              : 0,
        });
      } catch (err) {
        console.error("Error loading dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  const displayName = session?.user?.name || session?.user?.displayName || "";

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
      {/* MedSphere Welcome Banner */}
      <div
        className="rounded-[26px] p-7 sm:p-9 text-white"
        style={{
          background:
            "linear-gradient(125deg, #1A2F36 0%, #243B42 58%, #396D7E 100%)",
        }}
      >
        <span className="text-xs font-medium text-[#C5DEE6]">
          (VitaCare Hub Workspace)
        </span>
        <h1 className="text-2xl sm:text-4xl font-semibold tracking-[-0.02em] mt-1.5">
          Welcome back
          {displayName ? (
            <>
              ,{" "}
              <span className="font-editorial text-[#C5DEE6] text-[1.12em]">
                {displayName}
              </span>
            </>
          ) : (
            ""
          )}
        </h1>
        <p className="text-white/75 text-sm mt-2 max-w-2xl leading-relaxed">
          Manage your doctor appointments, emergency ambulance bookings, blood
          requests, and platform activity from one calm, unified dashboard.
        </p>
      </div>

      {/* Bento Stats */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(5)].map((_, idx) => (
            <div
              key={idx}
              className="rounded-[22px] bg-white border border-[#E6ECEE] p-6 animate-pulse space-y-4"
            >
              <div className="h-10 w-10 rounded-xl bg-[#EAF3F6]" />
              <div className="h-8 w-16 rounded bg-[#E6ECEE]" />
              <div className="h-4 w-32 rounded bg-[#FAFAFA]" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.title}
                href={c.href}
                className="group rounded-[22px] bg-white border border-[#E6ECEE] hover:border-[#243B42]/40 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(36,59,66,0.08)]"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF3F6] text-[#243B42] group-hover:bg-[#243B42] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6ECEE] text-[#5C6B70] group-hover:border-[#243B42] group-hover:text-[#243B42] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <p className="text-4xl font-semibold tracking-tight text-[#0D0D0D]">
                    {c.value}
                  </p>
                  <h2 className="text-sm font-semibold text-[#0D0D0D] mt-2">
                    {c.title}
                  </h2>
                  <p className="text-xs text-[#5C6B70] mt-0.5">{c.subtitle}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
