"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import axios from "axios";
import { Ambulance, Calendar, Clock, Droplet, MapPin, Stethoscope } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

const UserDashboard = () => {
  const { data: session } = useSession();
  const [appointments, setAppointments] = useState([]);
  const [ambulanceBookings, setAmbulanceBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const emailParam = session?.user?.email
          ? `?email=${encodeURIComponent(session.user.email)}`
          : "";
        const [apptRes, ambRes] = await Promise.all([
          axios.get(`/api/appointments${emailParam}`),
          axios.get(`/api/ambulanceBookings${emailParam}`),
        ]);
        setAppointments(Array.isArray(apptRes.data) ? apptRes.data : []);
        setAmbulanceBookings(Array.isArray(ambRes.data) ? ambRes.data : []);
      } catch (err) {
        console.error("Error loading user bookings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [session?.user?.email]);

  const statusStyle = (status) => {
    if (status === "completed" || status === "confirmed")
      return "bg-emerald-100 text-emerald-700 border-emerald-200";
    if (status === "cancelled")
      return "bg-slate-100 text-slate-600 border-slate-200";
    return "bg-amber-100 text-amber-700 border-amber-200";
  };

  return (
    <div className="space-y-8 p-2 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            My Healthcare Bookings
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Track your doctor appointments, ambulance requests, and quick actions
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/alldoctor">
            <Button className="bg-gradient-to-r from-[#00BDE0] to-teal-600 text-white rounded-xl cursor-pointer">
              <Stethoscope className="w-4 h-4 mr-1.5" />
              Book Doctor
            </Button>
          </Link>
          <Link href="/ambulance">
            <Button variant="outline" className="rounded-xl cursor-pointer">
              <Ambulance className="w-4 h-4 mr-1.5" />
              Book Ambulance
            </Button>
          </Link>
          <Link href="/dashboard/user/add-blood-post">
            <Button variant="outline" className="rounded-xl cursor-pointer">
              <Droplet className="w-4 h-4 mr-1.5" />
              Post Blood Request
            </Button>
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-48 rounded-2xl bg-slate-100 animate-pulse" />
          <div className="h-48 rounded-2xl bg-slate-100 animate-pulse" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Doctor Appointments */}
          <Card className="rounded-2xl border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="w-5 h-5 text-sky-600" />
                Doctor Appointments ({appointments.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {appointments.length === 0 ? (
                <p className="text-sm text-slate-500 py-6 text-center">
                  No appointments booked yet. Browse doctors to book your first consultation.
                </p>
              ) : (
                appointments.map((appt) => (
                  <div
                    key={appt._id}
                    className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">
                        {appt.patientName}
                      </span>
                      <Badge variant="outline" className={statusStyle(appt.status)}>
                        {appt.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-600 capitalize">
                      Department: <span className="font-medium">{appt.department}</span>
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {appt.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {appt.time}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 pt-1">{appt.reason}</p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Ambulance Bookings */}
          <Card className="rounded-2xl border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Ambulance className="w-5 h-5 text-teal-600" />
                Ambulance Bookings ({ambulanceBookings.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {ambulanceBookings.length === 0 ? (
                <p className="text-sm text-slate-500 py-6 text-center">
                  No ambulance bookings yet.
                </p>
              ) : (
                ambulanceBookings.map((b) => (
                  <div
                    key={b._id}
                    className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">
                        {b.ambulanceName}
                      </span>
                      <Badge variant="outline" className={statusStyle(b.status)}>
                        {b.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-600">
                      Patient: <span className="font-medium">{b.patientName}</span> · {b.phone}
                    </p>
                    <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> Pickup: {b.pickupAddress}
                    </p>
                    {b.rentPrice && (
                      <p className="text-xs font-semibold text-sky-700">{b.rentPrice}</p>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
