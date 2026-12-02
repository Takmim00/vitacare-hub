"use client";

import { Input } from "@/components/ui/input";
import axios from "axios";
import { Calendar, CheckCircle, Clock, Mail, Phone, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/appointments?status=pending");
      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch pending appointments:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      await axios.patch("/api/appointments", { id, status });
      toast.success(
        status === "completed"
          ? "Appointment marked as completed!"
          : "Appointment cancelled."
      );
      setAppointments((prev) => prev.filter((item) => item._id !== id));
    } catch {
      toast.error("Failed to update appointment status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const filtered = appointments.filter((a) => {
    const q = searchQuery.toLowerCase();
    return (
      (a.patientName || "").toLowerCase().includes(q) ||
      (a.department || "").toLowerCase().includes(q) ||
      (a.reason || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-[#5C6B70]">
            (Doctor Queue)
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0D0D0D] tracking-[-0.02em] mt-0.5">
            Pending{" "}
            <span className="font-editorial text-[#243B42] text-[1.12em]">
              Appointments
            </span>
          </h1>
          <p className="text-[#5C6B70] text-sm mt-1">
            Review incoming patient consultations and mark them complete.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C6B70]" />
          <Input
            placeholder="Search patient or department..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11 rounded-full bg-white border-[#E6ECEE]"
          />
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, idx) => (
            <div
              key={idx}
              className="rounded-[22px] bg-white border border-[#E6ECEE] p-6 animate-pulse space-y-3"
            >
              <div className="h-5 w-44 rounded bg-[#EAF3F6]" />
              <div className="h-4 w-72 rounded bg-[#FAFAFA]" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-[24px] bg-white border border-[#E6ECEE] p-12 text-center text-[#5C6B70] text-sm">
          No pending appointments right now.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((appt) => (
            <div
              key={appt._id}
              className="rounded-[22px] bg-white border border-[#E6ECEE] hover:border-[#243B42]/30 p-5 sm:p-6 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-[#0D0D0D]">
                    {appt.patientName}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C6B70] mt-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#243B42]" />{" "}
                      {appt.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#243B42]" />{" "}
                      {appt.time}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-[#243B42]" />{" "}
                      {appt.phone}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-[#243B42]" />{" "}
                      {appt.email}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center rounded-full bg-[#EAF3F6] text-[#243B42] px-3 py-1 text-xs font-semibold capitalize self-start">
                  {appt.department}
                </span>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 border-t border-[#F0F4F5]">
                <p className="text-sm text-[#4A5A60]">{appt.reason}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={updatingId === appt._id}
                    onClick={() => updateStatus(appt._id, "completed")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white text-xs font-medium disabled:opacity-50 transition-colors"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    Complete
                  </button>
                  <button
                    type="button"
                    disabled={updatingId === appt._id}
                    onClick={() => updateStatus(appt._id, "cancelled")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E6ECEE] bg-[#FAFAFA] hover:border-red-300 hover:text-red-600 text-[#4A5A60] text-xs font-medium disabled:opacity-50 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
