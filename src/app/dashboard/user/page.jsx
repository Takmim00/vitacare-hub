"use client";

import axios from "axios";
import {
  Ambulance,
  Calendar,
  CheckCircle2,
  Clock,
  Droplet,
  MapPin,
  Stethoscope,
  XCircle,
} from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

const UserDashboard = () => {
  const { data: session, status } = useSession();
  const [appointments, setAppointments] = useState([]);
  const [ambulanceBookings, setAmbulanceBookings] = useState([]);
  const [bloodPosts, setBloodPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = useCallback(async () => {
    if (status === "loading") return;
    if (!session?.user?.email) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const emailParam = `?email=${encodeURIComponent(session.user.email)}`;
      const [apptRes, ambRes, bloodRes] = await Promise.allSettled([
        axios.get(`/api/appointments${emailParam}`),
        axios.get(`/api/ambulanceBookings${emailParam}`),
        axios.get(`/api/allBloodPosts${emailParam}`),
      ]);

      setAppointments(
        apptRes.status === "fulfilled" && Array.isArray(apptRes.value.data)
          ? apptRes.value.data
          : []
      );
      setAmbulanceBookings(
        ambRes.status === "fulfilled" && Array.isArray(ambRes.value.data)
          ? ambRes.value.data
          : []
      );
      setBloodPosts(
        bloodRes.status === "fulfilled" && Array.isArray(bloodRes.value.data)
          ? bloodRes.value.data
          : []
      );
    } catch (err) {
      console.error("Error loading user bookings:", err);
    } finally {
      setLoading(false);
    }
  }, [session?.user?.email, status]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleCancelAppointment = async (id) => {
    setCancellingId(id);
    try {
      await axios.patch("/api/appointments", { id, status: "cancelled" });
      toast.success("Appointment cancelled.");
      fetchBookings();
    } catch {
      toast.error("Failed to cancel appointment.");
    } finally {
      setCancellingId(null);
    }
  };

  const handleCancelAmbulance = async (id) => {
    setCancellingId(id);
    try {
      await axios.patch("/api/ambulanceBookings", { id, status: "cancelled" });
      toast.success("Ambulance booking cancelled.");
      fetchBookings();
    } catch {
      toast.error("Failed to cancel ambulance booking.");
    } finally {
      setCancellingId(null);
    }
  };

  const statusBadge = (st) => {
    if (st === "completed" || st === "confirmed")
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (st === "cancelled")
      return "bg-[#FAFAFA] text-[#5C6B70] border-[#E6ECEE]";
    return "bg-amber-50 text-amber-800 border-amber-200";
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-[#5C6B70]">
            (Personal Activity)
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0D0D0D] tracking-[-0.02em] mt-0.5">
            My Healthcare{" "}
            <span className="font-editorial text-[#243B42] text-[1.12em]">
              Bookings
            </span>
          </h1>
          <p className="text-[#5C6B70] text-sm mt-1">
            Track your doctor appointments, ambulance bookings, and posted blood
            requests.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/alldoctor"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white text-xs font-medium transition-colors"
          >
            <Stethoscope className="w-3.5 h-3.5" />
            Book Doctor
          </Link>
          <Link
            href="/ambulance"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E6ECEE] hover:border-[#243B42] text-[#0D0D0D] text-xs font-medium transition-colors"
          >
            <Ambulance className="w-3.5 h-3.5 text-[#243B42]" />
            Book Ambulance
          </Link>
          <Link
            href="/dashboard/user/add-blood-post"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E6ECEE] hover:border-[#243B42] text-[#0D0D0D] text-xs font-medium transition-colors"
          >
            <Droplet className="w-3.5 h-3.5 text-[#243B42]" />
            Post Blood Request
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="rounded-[24px] bg-white border border-[#E6ECEE] p-6 animate-pulse space-y-4"
            >
              <div className="h-5 w-44 rounded bg-[#EAF3F6]" />
              <div className="h-24 rounded-2xl bg-[#FAFAFA]" />
              <div className="h-24 rounded-2xl bg-[#FAFAFA]" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Doctor Appointments */}
            <div className="rounded-[24px] bg-white border border-[#E6ECEE] p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#F0F4F5]">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#0D0D0D]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EAF3F6] text-[#243B42]">
                    <Calendar className="w-4 h-4" />
                  </span>
                  Doctor Appointments ({appointments.length})
                </h2>
              </div>

              {appointments.length === 0 ? (
                <p className="text-sm text-[#5C6B70] py-8 text-center">
                  No appointments booked yet. Browse specialists to schedule
                  your first visit.
                </p>
              ) : (
                <div className="space-y-3">
                  {appointments.map((appt) => (
                    <div
                      key={appt._id}
                      className="p-4 rounded-2xl border border-[#E6ECEE] bg-[#FAFAFA] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-semibold text-sm text-[#0D0D0D]">
                            {appt.doctorName || appt.department}
                          </p>
                          <p className="text-xs text-[#5C6B70]">
                            Patient: {appt.patientName} ·{" "}
                            <span className="capitalize">{appt.department}</span>
                          </p>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${statusBadge(
                            appt.status
                          )}`}
                        >
                          {appt.status}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C6B70]">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#243B42]" />{" "}
                          {appt.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#243B42]" />{" "}
                          {appt.time}
                        </span>
                      </div>

                      {appt.reason && (
                        <p className="text-xs text-[#4A5A60] pt-1">
                          {appt.reason}
                        </p>
                      )}

                      {appt.status === "pending" && (
                        <div className="pt-2">
                          <button
                            type="button"
                            disabled={cancellingId === appt._id}
                            onClick={() => handleCancelAppointment(appt._id)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline disabled:opacity-50"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            {cancellingId === appt._id
                              ? "Cancelling..."
                              : "Cancel Appointment"}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Ambulance Bookings */}
            <div className="rounded-[24px] bg-white border border-[#E6ECEE] p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#F0F4F5]">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#0D0D0D]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EAF3F6] text-[#243B42]">
                    <Ambulance className="w-4 h-4" />
                  </span>
                  Ambulance Bookings ({ambulanceBookings.length})
                </h2>
              </div>

              {ambulanceBookings.length === 0 ? (
                <p className="text-sm text-[#5C6B70] py-8 text-center">
                  No ambulance bookings yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {ambulanceBookings.map((b) => (
                    <div
                      key={b._id}
                      className="p-4 rounded-2xl border border-[#E6ECEE] bg-[#FAFAFA] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-[#0D0D0D]">
                          {b.ambulanceName}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${statusBadge(
                            b.status
                          )}`}
                        >
                          {b.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#4A5A60]">
                        Patient:{" "}
                        <span className="font-medium">{b.patientName}</span> ·{" "}
                        {b.phone}
                      </p>
                      <p className="text-xs text-[#5C6B70] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#243B42] shrink-0" />
                        <span>Pickup: {b.pickupAddress}</span>
                      </p>
                      <div className="flex items-center justify-between pt-1">
                        {b.rentPrice && (
                          <span className="text-xs font-semibold text-[#243B42]">
                            {b.rentPrice}
                          </span>
                        )}
                        {b.status === "pending" && (
                          <button
                            type="button"
                            disabled={cancellingId === b._id}
                            onClick={() => handleCancelAmbulance(b._id)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline disabled:opacity-50"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            {cancellingId === b._id
                              ? "Cancelling..."
                              : "Cancel Booking"}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* My Blood Requests */}
          <div className="rounded-[24px] bg-white border border-[#E6ECEE] p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#F0F4F5]">
              <h2 className="flex items-center gap-2 text-base font-semibold text-[#0D0D0D]">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EAF3F6] text-[#243B42]">
                  <Droplet className="w-4 h-4" />
                </span>
                My Blood Requests ({bloodPosts.length})
              </h2>
              <Link
                href="/all-blood-post"
                className="text-xs font-medium text-[#243B42] hover:underline"
              >
                View All Public Posts
              </Link>
            </div>

            {bloodPosts.length === 0 ? (
              <p className="text-sm text-[#5C6B70] py-6 text-center">
                You haven&apos;t posted any blood requests yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bloodPosts.map((post) => (
                  <div
                    key={post._id}
                    className="p-4 rounded-2xl border border-[#E6ECEE] bg-[#FAFAFA] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#243B42] text-white px-3 py-0.5 text-xs font-semibold">
                        <Droplet className="w-3 h-3 text-[#C5DEE6]" />
                        {post.bloodType} · {post.unitsNeeded} unit(s)
                      </span>
                      {post.isDonate ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold">
                          <CheckCircle2 className="w-3 h-3" />
                          Donor Responded
                        </span>
                      ) : (
                        <span className="rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 text-[10px] font-semibold capitalize">
                          {post.urgencyLevel || "Active"}
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-semibold text-[#0D0D0D]">
                      {post.patientName}
                    </p>
                    <p className="text-xs text-[#5C6B70] flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#243B42] shrink-0 mt-0.5" />
                      <span>
                        {post.hospital ? `${post.hospital}, ` : ""}
                        {post.location}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
