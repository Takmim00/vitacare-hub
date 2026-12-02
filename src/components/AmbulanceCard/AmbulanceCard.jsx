"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";
import toast from "react-hot-toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CalendarCheck,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";

function formatPhone(raw) {
  if (!raw) return "N/A";
  const cleaned = String(raw).trim();
  return cleaned.startsWith("+") ? cleaned : `+880 ${cleaned}`;
}

function formatPrice(raw) {
  if (!raw) return "Contact for price";
  const str = String(raw).trim();
  if (/bdt|৳|\$/i.test(str)) return str;
  return `${str} BDT`;
}

function AmbulanceCard({ ambulance }) {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    patientName: "",
    phone: "",
    pickupAddress: "",
    notes: "",
  });

  const phoneDisplay = formatPhone(ambulance?.phoneNumber);
  const priceDisplay = formatPrice(ambulance?.rentPrice);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!formData.patientName.trim() || !formData.phone.trim() || !formData.pickupAddress.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post("/api/ambulanceBookings", {
        ambulanceId: ambulance?._id || "",
        ambulanceName: ambulance?.ambulanceName || "Emergency Ambulance",
        location: ambulance?.location || "",
        rentPrice: priceDisplay,
        patientName: formData.patientName.trim(),
        phone: formData.phone.trim(),
        pickupAddress: formData.pickupAddress.trim(),
        userEmail: session?.user?.email || "",
        notes: formData.notes.trim(),
      });
      toast.success("Ambulance booked! Our dispatch team will call you shortly.");
      setFormData({ patientName: "", phone: "", pickupAddress: "", notes: "" });
      setOpen(false);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to book ambulance.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Card className="group overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 w-full rounded-2xl flex flex-col">
        <div className="relative h-56 w-full overflow-hidden bg-slate-100">
          <img
            src={
              ambulance?.ambulanceImage ||
              "https://images.unsplash.com/photo-1587745416684-47953f16f02f?w=800&auto=format&fit=crop&q=80"
            }
            alt={ambulance?.ambulanceName || "Ambulance"}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />

          <Badge className="absolute top-3.5 right-3.5 bg-teal-600/95 hover:bg-teal-600 text-white border-0 shadow-sm">
            <Clock className="w-3 h-3 mr-1" />
            24/7 Ready
          </Badge>

          <Badge className="absolute top-3.5 left-3.5 bg-sky-600/95 hover:bg-sky-600 text-white border-0 shadow-sm">
            <ShieldCheck className="w-3 h-3 mr-1" />
            {ambulance?.type || "Life Support"}
          </Badge>

          <div className="absolute bottom-3.5 left-3.5 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-2 shadow-sm">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-semibold text-slate-700">
              ETA {ambulance?.responseTime || "5-10 min"}
            </span>
          </div>
        </div>

        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors line-clamp-1">
            {ambulance?.ambulanceName}
          </CardTitle>
          <div className="flex items-center gap-1.5 mt-1">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-xs font-medium text-slate-500">
              4.9 · Verified Fleet
            </span>
          </div>
        </CardHeader>

        <CardContent className="space-y-3.5 pb-4 flex-1">
          <div className="flex items-baseline justify-between rounded-xl bg-sky-50/70 border border-sky-100 px-3.5 py-2.5">
            <span className="text-xl font-bold text-sky-700">{priceDisplay}</span>
            <span className="text-xs font-medium text-slate-500">per trip</span>
          </div>

          <div className="flex items-center gap-2.5 text-slate-600 text-sm">
            <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <span className="font-medium truncate">{ambulance?.location}</span>
          </div>

          <div className="flex items-center gap-2.5 text-slate-600 text-sm">
            <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <span className="font-medium">{phoneDisplay}</span>
          </div>
        </CardContent>

        <CardFooter className="pt-0 pb-5 px-6">
          <div className="w-full grid grid-cols-2 gap-2.5">
            <Button
              onClick={() => setOpen(true)}
              className="w-full bg-gradient-to-r from-[#00BDE0] to-teal-600 hover:from-sky-600 hover:to-teal-700 text-white font-semibold h-10 rounded-xl shadow-sm cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 mr-1.5" />
              Book Now
            </Button>
            <a href={`tel:${phoneDisplay.replace(/\s+/g, "")}`} className="w-full">
              <Button
                type="button"
                variant="outline"
                className="w-full border-slate-200 text-slate-700 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200 h-10 rounded-xl font-medium cursor-pointer"
              >
                <Phone className="w-4 h-4 mr-1.5" />
                Call
              </Button>
            </a>
          </div>
        </CardFooter>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-900">
              Book {ambulance?.ambulanceName}
            </DialogTitle>
            <DialogDescription className="text-slate-600">
              {ambulance?.location} · {priceDisplay} — Enter pickup details for immediate dispatch.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleBook} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label htmlFor="patientName">Patient / Contact Name *</Label>
              <Input
                id="patientName"
                placeholder="Enter full name"
                value={formData.patientName}
                onChange={(e) =>
                  setFormData({ ...formData, patientName: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                placeholder="+880 1XXX-XXXXXX"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="pickupAddress">Pickup Address *</Label>
              <Input
                id="pickupAddress"
                placeholder="House, Road, Area, Hospital..."
                value={formData.pickupAddress}
                onChange={(e) =>
                  setFormData({ ...formData, pickupAddress: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="notes">Emergency Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Oxygen required, ICU support, patient condition..."
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                rows={3}
              />
            </div>

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-to-r from-[#00BDE0] to-teal-600 hover:from-sky-600 hover:to-teal-700 text-white font-semibold"
              >
                {isSubmitting ? "Booking..." : "Confirm Booking"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default AmbulanceCard;
