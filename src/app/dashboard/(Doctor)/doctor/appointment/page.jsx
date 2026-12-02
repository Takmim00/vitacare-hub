"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { Calendar, CheckCircle, Clock, Mail, Phone, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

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
    try {
      await axios.patch("/api/appointments", { id, status });
      toast.success(
        status === "completed"
          ? "Appointment marked as completed!"
          : "Appointment cancelled."
      );
      setAppointments((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      toast.error("Failed to update appointment status.");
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
    <div className="space-y-6 p-2 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            Pending Appointments
          </h1>
          <p className="text-slate-600 text-sm">
            Review incoming patient consultations and mark them complete
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search patient or department..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-xl"
          />
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 rounded-2xl bg-slate-100 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card className="rounded-2xl border-slate-200/80">
          <CardContent className="p-12 text-center text-slate-500">
            No pending appointments right now.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((appt) => (
            <Card
              key={appt._id}
              className="rounded-2xl border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardHeader className="pb-2 flex flex-row items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-lg font-bold text-slate-900">
                    {appt.patientName}
                  </CardTitle>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {appt.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {appt.time}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5" /> {appt.phone}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5" /> {appt.email}
                    </span>
                  </div>
                </div>
                <Badge className="bg-sky-100 text-sky-700 border-sky-200 capitalize">
                  {appt.department}
                </Badge>
              </CardHeader>
              <CardContent className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
                <p className="text-sm text-slate-600">{appt.reason}</p>
                <div className="flex gap-2 shrink-0">
                  <Button
                    size="sm"
                    onClick={() => updateStatus(appt._id, "completed")}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl cursor-pointer"
                  >
                    <CheckCircle className="w-4 h-4 mr-1.5" />
                    Complete
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(appt._id, "cancelled")}
                    className="border-slate-200 text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                  >
                    <X className="w-4 h-4 mr-1.5" />
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
