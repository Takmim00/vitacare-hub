"use client";

import { Input } from "@/components/ui/input";
import axios from "axios";
import { Calendar, CheckCircle2, Clock, Mail, Phone, Search } from "lucide-react";
import { useEffect, useState } from "react";

export default function CompletedAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompleted = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get("/api/appointments?status=completed");
        setAppointments(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load completed appointments:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCompleted();
  }, []);

  const filtered = appointments.filter((a) => {
    const q = searchQuery.toLowerCase();
    return (
      (a.patientName || "").toLowerCase().includes(q) ||
      (a.department || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-[#5C6B70]">
            (Consultation History)
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0D0D0D] tracking-[-0.02em] mt-0.5">
            Completed{" "}
            <span className="font-editorial text-[#243B42] text-[1.12em]">
              Appointments
            </span>
          </h1>
          <p className="text-[#5C6B70] text-sm mt-1">
            Archive of completed patient consultations.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C6B70]" />
          <Input
            placeholder="Search completed..."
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
          No completed appointments yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((appt) => (
            <div
              key={appt._id}
              className="rounded-[22px] bg-white border border-[#E6ECEE] p-5 sm:p-6 space-y-3"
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
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF3F6] text-[#243B42] px-3 py-1 text-xs font-semibold self-start">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Completed
                </span>
              </div>
              {appt.reason && (
                <p className="text-sm text-[#4A5A60] pt-2 border-t border-[#F0F4F5]">
                  {appt.reason}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
