"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import axios from "axios";
import {
  Ambulance,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Droplet,
  Eye,
  EyeOff,
  KeyRound,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  User,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function UserProfile() {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState("appointments");
  const [copied, setCopied] = useState(false);
  const [loadingActivity, setLoadingActivity] = useState(true);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPwd, setShowPwd] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [activity, setActivity] = useState({
    appointments: [],
    ambulances: [],
    bloodPosts: [],
  });

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }

    setUpdatingPassword(true);
    try {
      const { data } = await axios.post("/api/changePassword", {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success(data?.message || "Password updated successfully!");
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to update password."
      );
    } finally {
      setUpdatingPassword(false);
    }
  };

  useEffect(() => {
    const loadActivity = async () => {
      if (status === "loading") return;
      if (!session?.user?.email) {
        setLoadingActivity(false);
        return;
      }
      try {
        setLoadingActivity(true);
        const q = `?email=${encodeURIComponent(session.user.email)}`;
        const [apRes, amRes, blRes] = await Promise.allSettled([
          axios.get(`/api/appointments${q}`),
          axios.get(`/api/ambulanceBookings${q}`),
          axios.get(`/api/allBloodPosts${q}`),
        ]);
        setActivity({
          appointments:
            apRes.status === "fulfilled" && Array.isArray(apRes.value.data)
              ? apRes.value.data
              : [],
          ambulances:
            amRes.status === "fulfilled" && Array.isArray(amRes.value.data)
              ? amRes.value.data
              : [],
          bloodPosts:
            blRes.status === "fulfilled" && Array.isArray(blRes.value.data)
              ? blRes.value.data
              : [],
        });
      } catch (err) {
        console.error("Failed to load profile activity:", err);
      } finally {
        setLoadingActivity(false);
      }
    };
    loadActivity();
  }, [session?.user?.email, status]);

  if (status === "loading") {
    return <LoadingSpinner fullScreen label="Loading your profile..." />;
  }

  if (status === "unauthenticated") {
    return (
      <div
        className="min-h-[82vh] flex items-center justify-center px-4 py-12"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #EEF6F9 52%, #CFE4EC 100%)",
        }}
      >
        <div className="max-w-md w-full rounded-[28px] bg-white border border-[#E6ECEE] p-8 text-center space-y-5 shadow-[0_18px_46px_rgba(36,59,66,0.09)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3F6] text-[#243B42]">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-[#0D0D0D]">
              Sign in to view your profile
            </h1>
            <p className="text-sm text-[#5C6B70]">
              Access your personal health overview, upcoming consultations,
              ambulance bookings, and blood requests.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white text-sm font-medium transition-colors"
            >
              Log in
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-[#E6ECEE] hover:border-[#243B42] text-sm font-medium text-[#0D0D0D]"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const user = session?.user;
  const displayName = user?.name || user?.displayName || "VitaCare Member";
  const firstName = displayName.split(" ")[0];
  const email = user?.email || "Not provided";
  const role = user?.userType || "general";
  const roleLabel =
    role === "admin"
      ? "Administrator"
      : role === "doctor"
      ? "Verified Doctor"
      : "Patient Member";

  const initials = displayName
    .replace(/[^a-zA-Z\s]/g, "")
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const handleCopyEmail = () => {
    if (!email || email === "Not provided") return;
    navigator.clipboard?.writeText(email);
    setCopied(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopied(false), 1800);
  };

  const statusPill = (st) => {
    if (st === "completed" || st === "confirmed")
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (st === "cancelled")
      return "bg-[#FAFAFA] text-[#5C6B70] border-[#E6ECEE]";
    return "bg-amber-50 text-amber-800 border-amber-200";
  };

  const quickActions = [
    {
      label: "Find a Specialist",
      sub: "Book doctor visit",
      href: "/alldoctor",
      icon: Stethoscope,
    },
    {
      label: "Book Ambulance",
      sub: "24/7 dispatch",
      href: "/ambulance",
      icon: Ambulance,
    },
    {
      label: "Post Blood Request",
      sub: "Urgent donors",
      href: "/blood",
      icon: Droplet,
    },
    {
      label: "Ask-Med AI",
      sub: "Instant guidance",
      href: "/ask-med",
      icon: Sparkles,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Seamless MedSphere Top Header Band */}
      <section
        className="w-full border-b border-[#E6ECEE]"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #EEF6F9 55%, #CFE4EC 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs font-medium text-[#5C6B70] mb-1.5">
              (Personal Health Hub)
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.08]">
              Hello,{" "}
              <span className="font-editorial text-[#243B42] text-[1.12em]">
                {firstName}
              </span>
            </h1>
            <p className="text-sm text-[#4A5A60] mt-2">
              Manage your account identity, track bookings, and access instant
              care tools.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 rounded-full text-white text-sm font-medium shadow-[0_8px_22px_rgba(36,59,66,0.2)]"
              style={{
                background:
                  "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
              }}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#243B42]">
                <LayoutDashboard className="w-4 h-4" />
              </span>
              <span>Open Dashboard</span>
            </Link>

            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#E6ECEE] hover:border-red-300 hover:text-red-600 text-sm font-medium text-[#4A5A60] transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </section>

      {/* Main Bento Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN (4 cols): Identity Card + Dark Quick Care Panel */}
          <div className="lg:col-span-4 space-y-6">
            {/* Identity Card */}
            <div className="rounded-[26px] bg-white border border-[#E6ECEE] p-6 space-y-6 shadow-[0_8px_30px_rgba(36,59,66,0.04)]">
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  {user?.image ? (
                    <img
                      src={user.image}
                      alt={displayName}
                      className="h-18 w-18 rounded-[20px] object-cover border-2 border-[#EAF3F6]"
                    />
                  ) : (
                    <div className="h-18 w-18 rounded-[20px] bg-[#243B42] text-white text-xl font-semibold flex items-center justify-center">
                      {initials || "V"}
                    </div>
                  )}
                  <span
                    title="Active Account"
                    className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-emerald-500 ring-2 ring-white"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="text-lg font-semibold text-[#0D0D0D] truncate">
                    {displayName}
                  </h2>
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#EAF3F6] text-[#243B42] px-2.5 py-0.5 text-[11px] font-semibold">
                    <ShieldCheck className="w-3 h-3" />
                    {roleLabel}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#F0F4F5] text-sm">
                <div className="rounded-2xl bg-[#FAFAFA] border border-[#E6ECEE] p-3.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mail className="w-4 h-4 text-[#243B42] shrink-0" />
                    <span className="text-xs font-medium text-[#0D0D0D] truncate">
                      {email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email"
                    className="p-1.5 rounded-lg hover:bg-white text-[#5C6B70] hover:text-[#243B42] transition-colors shrink-0"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="rounded-2xl bg-[#FAFAFA] border border-[#E6ECEE] p-3.5 flex items-center gap-2.5">
                  <User className="w-4 h-4 text-[#243B42] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#5C6B70]">Account Status</p>
                    <p className="text-xs font-semibold text-[#0D0D0D]">
                      Verified · Active VitaCare Member
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab("security")}
                  className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-full border border-[#E6ECEE] bg-[#FAFAFA] hover:border-[#243B42] hover:bg-[#EAF3F6] text-[#243B42] text-xs font-semibold transition-colors"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  Update Password
                </button>
              </div>
            </div>

            {/* Dark Quick Care Actions */}
            <div className="rounded-[26px] bg-[#243B42] text-white p-6 space-y-4">
              <div>
                <span className="text-[11px] text-[#C5DEE6]">
                  (Quick Care Actions)
                </span>
                <h3 className="text-lg font-semibold mt-0.5">
                  Need care right now?
                </h3>
              </div>

              <div className="space-y-2.5">
                {quickActions.map((act) => {
                  const Icon = act.icon;
                  return (
                    <Link
                      key={act.label}
                      href={act.href}
                      className="group flex items-center justify-between rounded-2xl bg-white/8 hover:bg-white/15 border border-white/10 px-4 py-3 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5DEE6]/20 text-[#C5DEE6]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">
                            {act.label}
                          </p>
                          <p className="text-[11px] text-white/65">{act.sub}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#C5DEE6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (8 cols): Live Stats Bento + Interactive Recent Activity */}
          <div className="lg:col-span-8 space-y-6">
            {/* 3-Card Live Summary Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-[22px] bg-white border border-[#E6ECEE] p-5 flex flex-col justify-between min-h-[130px]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#5C6B70]">
                    Doctor Visits
                  </span>
                  <Calendar className="w-4 h-4 text-[#243B42]" />
                </div>
                <p className="text-4xl font-semibold text-[#0D0D0D]">
                  {activity.appointments.length}
                </p>
              </div>

              <div
                className="rounded-[22px] border border-[#C5DEE6] p-5 flex flex-col justify-between min-h-[130px]"
                style={{
                  background:
                    "linear-gradient(145deg, #F3F9FB 0%, #D5E8EF 100%)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#243B42]">
                    Ambulance Bookings
                  </span>
                  <Ambulance className="w-4 h-4 text-[#243B42]" />
                </div>
                <p className="text-4xl font-semibold text-[#0D0D0D]">
                  {activity.ambulances.length}
                </p>
              </div>

              <div className="rounded-[22px] bg-[#243B42] text-white p-5 flex flex-col justify-between min-h-[130px]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#C5DEE6]">
                    Blood Requests
                  </span>
                  <Droplet className="w-4 h-4 text-[#C5DEE6]" />
                </div>
                <p className="text-4xl font-semibold text-white">
                  {activity.bloodPosts.length}
                </p>
              </div>
            </div>

            {/* Interactive Recent Activity Tabs */}
            <div className="rounded-[26px] bg-white border border-[#E6ECEE] p-6 space-y-5 shadow-[0_8px_30px_rgba(36,59,66,0.04)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F0F4F5]">
                <div className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto p-1 rounded-2xl sm:rounded-full bg-[#FAFAFA] border border-[#E6ECEE] gap-1">
                  {[
                    {
                      id: "appointments",
                      label: `Appointments (${activity.appointments.length})`,
                    },
                    {
                      id: "ambulances",
                      label: `Ambulance (${activity.ambulances.length})`,
                    },
                    {
                      id: "blood",
                      label: `Blood (${activity.bloodPosts.length})`,
                    },
                    {
                      id: "security",
                      label: "Password",
                    },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        activeTab === tab.id
                          ? "bg-[#243B42] text-white"
                          : "text-[#5C6B70] hover:text-[#0D0D0D]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <Link
                  href="/dashboard/user"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#243B42] hover:underline"
                >
                  Manage in Dashboard
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {activeTab === "security" ? (
                <form
                  onSubmit={handlePasswordChange}
                  className="max-w-lg space-y-4 pt-1"
                >
                  <div>
                    <h3 className="text-base font-semibold text-[#0D0D0D]">
                      Update Account Password
                    </h3>
                    <p className="text-xs text-[#5C6B70] mt-0.5">
                      Use a strong password with at least 6 characters to keep
                      your health account secure.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="currentPassword"
                      className="text-xs font-semibold text-[#0D0D0D]"
                    >
                      Current Password
                    </Label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#5C6B70] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <Input
                        id="currentPassword"
                        type={showPwd.current ? "text" : "password"}
                        placeholder="Enter current password"
                        value={passwordForm.currentPassword}
                        onChange={(e) =>
                          setPasswordForm({
                            ...passwordForm,
                            currentPassword: e.target.value,
                          })
                        }
                        className="pl-10 pr-10 h-11 rounded-2xl bg-[#FAFAFA] focus:bg-white border-[#E6ECEE]"
                        required={session?.provider !== "google"}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowPwd((p) => ({ ...p, current: !p.current }))
                        }
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5C6B70] hover:text-[#243B42]"
                      >
                        {showPwd.current ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="newPassword"
                      className="text-xs font-semibold text-[#0D0D0D]"
                    >
                      New Password
                    </Label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-[#5C6B70] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <Input
                        id="newPassword"
                        type={showPwd.next ? "text" : "password"}
                        placeholder="Enter new password (min. 6 characters)"
                        minLength={6}
                        value={passwordForm.newPassword}
                        onChange={(e) =>
                          setPasswordForm({
                            ...passwordForm,
                            newPassword: e.target.value,
                          })
                        }
                        className="pl-10 pr-10 h-11 rounded-2xl bg-[#FAFAFA] focus:bg-white border-[#E6ECEE]"
                        required
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowPwd((p) => ({ ...p, next: !p.next }))
                        }
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5C6B70] hover:text-[#243B42]"
                      >
                        {showPwd.next ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="confirmPassword"
                      className="text-xs font-semibold text-[#0D0D0D]"
                    >
                      Confirm New Password
                    </Label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-[#5C6B70] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <Input
                        id="confirmPassword"
                        type={showPwd.confirm ? "text" : "password"}
                        placeholder="Re-enter new password"
                        minLength={6}
                        value={passwordForm.confirmPassword}
                        onChange={(e) =>
                          setPasswordForm({
                            ...passwordForm,
                            confirmPassword: e.target.value,
                          })
                        }
                        className="pl-10 pr-10 h-11 rounded-2xl bg-[#FAFAFA] focus:bg-white border-[#E6ECEE]"
                        required
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowPwd((p) => ({ ...p, confirm: !p.confirm }))
                        }
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5C6B70] hover:text-[#243B42]"
                      >
                        {showPwd.confirm ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={updatingPassword}
                    className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-full text-white text-sm font-medium shadow-[0_8px_20px_rgba(36,59,66,0.2)] disabled:opacity-50 transition-all"
                    style={{
                      background:
                        "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
                    }}
                  >
                    {updatingPassword ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Updating...</span>
                      </>
                    ) : (
                      <span>Update Password</span>
                    )}
                  </button>
                </form>
              ) : loadingActivity ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-20 rounded-2xl bg-[#FAFAFA] animate-pulse"
                    />
                  ))}
                </div>
              ) : activeTab === "appointments" ? (
                activity.appointments.length === 0 ? (
                  <div className="py-10 text-center space-y-3">
                    <p className="text-sm font-medium text-[#0D0D0D]">
                      No doctor appointments yet
                    </p>
                    <p className="text-xs text-[#5C6B70]">
                      Find a verified specialist and schedule your first visit.
                    </p>
                    <Link
                      href="/alldoctor"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#243B42] text-white text-xs font-medium"
                    >
                      Browse Doctors
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {activity.appointments.slice(0, 5).map((appt) => (
                      <div
                        key={appt._id}
                        className="rounded-2xl bg-[#FAFAFA] border border-[#E6ECEE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-semibold text-[#0D0D0D]">
                            {appt.doctorName || appt.department}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C6B70]">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#243B42]" />
                              {appt.date}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-[#243B42]" />
                              {appt.time}
                            </span>
                            <span className="capitalize">
                              {appt.department}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold capitalize self-start sm:self-center ${statusPill(
                            appt.status
                          )}`}
                        >
                          {appt.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )
              ) : activeTab === "ambulances" ? (
                activity.ambulances.length === 0 ? (
                  <div className="py-10 text-center space-y-2">
                    <p className="text-sm font-medium text-[#0D0D0D]">
                      No ambulance bookings yet
                    </p>
                    <p className="text-xs text-[#5C6B70]">
                      24/7 ICU & AC ambulance support is ready whenever needed.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {activity.ambulances.slice(0, 5).map((b) => (
                      <div
                        key={b._id}
                        className="rounded-2xl bg-[#FAFAFA] border border-[#E6ECEE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-semibold text-[#0D0D0D]">
                            {b.ambulanceName}
                          </p>
                          <p className="text-xs text-[#5C6B70] flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#243B42] shrink-0" />
                            <span>{b.pickupAddress}</span>
                          </p>
                        </div>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold capitalize self-start sm:self-center ${statusPill(
                            b.status
                          )}`}
                        >
                          {b.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )
              ) : activity.bloodPosts.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-sm font-medium text-[#0D0D0D]">
                    No blood requests posted yet
                  </p>
                  <p className="text-xs text-[#5C6B70]">
                    Post an urgent request anytime to reach community donors.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {activity.bloodPosts.slice(0, 5).map((post) => (
                    <div
                      key={post._id}
                      className="rounded-2xl bg-[#FAFAFA] border border-[#E6ECEE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-[#243B42] text-white px-2.5 py-0.5 text-xs font-semibold">
                            {post.bloodType}
                          </span>
                          <p className="text-sm font-semibold text-[#0D0D0D]">
                            {post.patientName}
                          </p>
                        </div>
                        <p className="text-xs text-[#5C6B70]">
                          {post.hospital ? `${post.hospital}, ` : ""}
                          {post.location}
                        </p>
                      </div>
                      {post.isDonate ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-0.5 text-[11px] font-semibold self-start sm:self-center">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Donor Responded
                        </span>
                      ) : (
                        <span className="rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-3 py-0.5 text-[11px] font-semibold capitalize self-start sm:self-center">
                          {post.urgencyLevel || "Active"}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
