"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    <div className="space-y-6 p-2 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            Completed Appointments
          </h1>
          <p className="text-slate-600 text-sm">
            History of completed patient consultations
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search completed..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-xl"
          />
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-slate-100 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card className="rounded-2xl border-slate-200/80">
          <CardContent className="p-12 text-center text-slate-500">
            No completed appointments yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((appt) => (
            <Card key={appt._id} className="rounded-2xl border-slate-200/80 shadow-sm">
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
                <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                  Completed
                </Badge>
              </CardHeader>
              <CardContent className="pt-1 text-sm text-slate-600">
                {appt.reason}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
