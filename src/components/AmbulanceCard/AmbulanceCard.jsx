"use client";

import { Button } from "@/components/ui/button";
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
import axios from "axios";
import {
  CalendarCheck,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { useState } from "react";
import toast from "react-hot-toast";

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
    if (
      !formData.patientName.trim() ||
      !formData.phone.trim() ||
      !formData.pickupAddress.trim()
    ) {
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
      <div className="group rounded-[24px] overflow-hidden bg-white border border-[#E6ECEE] hover:border-[#243B42]/35 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(36,59,66,0.09)] flex flex-col">
        {/* Image Header */}
        <div className="relative h-52 w-full overflow-hidden bg-[#EAF3F6]">
          <img
            src={
              ambulance?.ambulanceImage ||
              "https://images.unsplash.com/photo-1587745416684-47953f16f02f?w=800&auto=format&fit=crop&q=80"
            }
            alt={ambulance?.ambulanceName || "Ambulance"}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#243B42]/90 backdrop-blur-sm text-white px-3 py-1 text-[11px] font-medium">
            <ShieldCheck className="w-3 h-3 text-[#C5DEE6]" />
            {ambulance?.type || "Life Support"}
          </span>

          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 text-[#243B42] px-3 py-1 text-[11px] font-semibold">
            <Clock className="w-3 h-3" />
            24/7 Ready
          </span>

          <div className="absolute bottom-3 left-3 bg-white/95 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-xs">
            <span className="w-2 h-2 bg-emerald-500 rounded-full" />
            <span className="text-[11px] font-medium text-[#0D0D0D]">
              ETA {ambulance?.responseTime || "5-10 min"}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-[#0D0D0D] line-clamp-1">
              {ambulance?.ambulanceName}
            </h3>

            <div className="flex items-baseline justify-between rounded-2xl bg-[#FAFAFA] border border-[#E6ECEE] px-4 py-2.5">
              <span className="text-lg font-semibold text-[#243B42]">
                {priceDisplay}
              </span>
              <span className="text-xs text-[#5C6B70]">per trip</span>
            </div>

            <div className="space-y-1.5 text-sm text-[#4A5A60]">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#243B42] shrink-0" />
                <span className="truncate">{ambulance?.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#243B42] shrink-0" />
                <span>{phoneDisplay}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[#F0F4F5]">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 h-10 rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white text-xs font-medium transition-colors"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              Book Now
            </button>
            <a
              href={`tel:${phoneDisplay.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-1.5 h-10 rounded-full border border-[#E6ECEE] hover:border-[#243B42] bg-[#FAFAFA] text-[#0D0D0D] text-xs font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-[#0D0D0D]">
              Book {ambulance?.ambulanceName}
            </DialogTitle>
            <DialogDescription className="text-[#5C6B70]">
              {ambulance?.location} · {priceDisplay} — Enter pickup details for
              immediate dispatch.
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
                className="rounded-full"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white"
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
