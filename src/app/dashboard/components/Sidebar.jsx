"use client";

import VitaCareLogo from "@/components/Logo/VitaCareLogo";
import {
  Ambulance,
  Calendar,
  CheckCircle2,
  Droplet,
  Home,
  LayoutDashboard,
  LogOut,
  Stethoscope,
  UserPlus,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Sidebar({
  isMobile,
  sidebarOpen,
  setSidebarOpen,
  handleLogout,
  session,
}) {
  const pathname = usePathname();
  const [role, setRole] = useState(session?.user?.userType || "general");

  useEffect(() => {
    if (session?.user?.userType) {
      setRole(session.user.userType);
    }
    const syncRole = async () => {
      if (!session?.user?.email) return;
      try {
        const res = await fetch("/api/getAllUsers");
        const users = await res.json();
        const currentUser = (Array.isArray(users) ? users : []).find(
          (u) => u.email === session.user.email
        );
        if (currentUser?.userType) {
          setRole(currentUser.userType);
        }
      } catch {
        // Keep session role fallback
      }
    };
    syncRole();
  }, [session]);

  const navItems = [
    {
      icon: LayoutDashboard,
      label: "Overview",
      href: "/dashboard",
      role: ["admin", "general", "doctor"],
    },
    {
      icon: Calendar,
      label: "My Bookings",
      href: "/dashboard/user",
      role: ["general", "admin"],
    },
    {
      icon: Droplet,
      label: "Post Blood Request",
      href: "/dashboard/user/add-blood-post",
      role: ["general", "admin"],
    },
    {
      icon: Ambulance,
      label: "Add Ambulance",
      href: "/dashboard/admin/addAmbulance",
      role: ["admin"],
    },
    {
      icon: Stethoscope,
      label: "Doctor Management",
      href: "/dashboard/admin/doctorManagement",
      role: ["admin"],
    },
    {
      icon: Users,
      label: "Manage Users",
      href: "/dashboard/admin/manageUser",
      role: ["admin"],
    },
    {
      icon: UserPlus,
      label: "Add Doctor",
      href: "/dashboard/admin/adddoctor",
      role: ["admin"],
    },
    {
      icon: Calendar,
      label: "Pending Appointments",
      href: "/dashboard/doctor/appointment",
      role: ["doctor", "admin"],
    },
    {
      icon: CheckCircle2,
      label: "Completed Appointments",
      href: "/dashboard/doctor/completeAppointment",
      role: ["doctor", "admin"],
    },
  ];

  const displayName =
    session?.user?.name || session?.user?.displayName || "VitaCare Member";
  const roleLabel =
    role === "admin" ? "Admin" : role === "doctor" ? "Doctor" : "Patient";

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-64 h-screen bg-[#243B42] text-white transform transition-transform duration-200 ease-in-out md:sticky md:top-0 md:translate-x-0 shrink-0 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex h-16 items-center px-5 border-b border-white/10">
          <Link href="/" onClick={() => isMobile && setSidebarOpen(false)}>
            <VitaCareLogo variant="dark" />
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-5 px-3 space-y-1">
          {navItems
            .filter((item) => item.role.includes(role))
            .map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => isMobile && setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#C5DEE6] text-[#243B42] font-semibold"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}

          <div className="pt-4 mt-4 border-t border-white/10">
            <Link
              href="/"
              onClick={() => isMobile && setSidebarOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            >
              <Home className="h-4 w-4 shrink-0" />
              <span>Back to Website</span>
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 p-4 space-y-3 bg-[#1D3137]">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {displayName}
              </p>
              <p className="text-xs text-white/60 truncate">
                {session?.user?.email || ""}
              </p>
            </div>
            <span className="rounded-full bg-[#C5DEE6]/20 text-[#C5DEE6] px-2.5 py-0.5 text-[10px] font-semibold shrink-0">
              {roleLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-red-500/20 hover:border-red-400/40 text-white/90 py-2 text-xs font-medium transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
