"use client";

import AmbulanceCard from "@/components/AmbulanceCard/AmbulanceCard";
import { Input } from "@/components/ui/input";
import axios from "axios";
import {
  ArrowUpRight,
  Clock,
  Filter,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const AmbulanceService = () => {
  const [ambulances, setAmbulances] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");

  useEffect(() => {
    const fetchAmbulances = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get("/api/getAllAmbulances");
        setAmbulances(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching ambulances:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAmbulances();
  }, []);

  const locations = useMemo(() => {
    const unique = Array.from(
      new Set(ambulances.map((a) => a.location).filter(Boolean))
    );
    return ["all", ...unique];
  }, [ambulances]);

  const filteredAmbulances = useMemo(() => {
    return ambulances.filter((ambulance) => {
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (ambulance.ambulanceName || "").toLowerCase().includes(q) ||
        (ambulance.location || "").toLowerCase().includes(q) ||
        (ambulance.type || "").toLowerCase().includes(q);

      const matchesLocation =
        selectedLocation === "all" || ambulance.location === selectedLocation;

      return matchesSearch && matchesLocation;
    });
  }, [ambulances, searchTerm, selectedLocation]);

  const stats = [
    { number: "24/7", label: "Dispatch Ready", icon: Clock },
    { number: `${ambulances.length || 6}+`, label: "Active Fleet", icon: Truck },
    { number: "< 10m", label: "Avg Response", icon: ShieldCheck },
    { number: "99.9%", label: "Safe Transfers", icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* MedSphere Editorial Header */}
      <section
        className="w-full border-b border-[#E6ECEE]"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #EEF6F9 58%, #CFE4EC 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <span className="inline-block text-xs font-medium text-[#5C6B70] mb-2.5">
            (24/7 Emergency Transport)
          </span>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.08]">
            Rapid{" "}
            <span className="font-editorial text-[#243B42] text-[1.12em]">
              Ambulance
            </span>{" "}
            Service
          </h1>
          <p className="mt-3 text-sm sm:text-[15.5px] text-[#4A5A60] max-w-xl mx-auto">
            Reliable ICU, AC, and life-support medical transportation available
            around the clock with transparent per-trip pricing.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Bento Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="rounded-[22px] bg-[#FAFAFA] border border-[#E6ECEE] p-3.5 sm:p-5 flex items-center gap-3 sm:gap-4 min-w-0"
              >
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3F6] text-[#243B42]">
                  <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xl sm:text-2xl font-semibold text-[#0D0D0D] leading-tight">
                    {stat.number}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#5C6B70] font-medium mt-0.5 truncate">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Search & Location Filter Bar */}
        <div className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] p-4 flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5C6B70] w-4 h-4" />
            <Input
              placeholder="Search ambulances by name, type, or area..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 h-11 rounded-full bg-white border-[#E6ECEE] focus-visible:ring-[#243B42]"
            />
          </div>
          <div className="flex flex-wrap sm:flex-nowrap gap-2.5">
            <div className="relative min-w-[200px] flex-1 sm:flex-none">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5C6B70] w-4 h-4 pointer-events-none" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full pl-11 pr-8 h-11 border border-[#E6ECEE] rounded-full focus:border-[#243B42] focus:outline-none bg-white text-sm text-[#0D0D0D]"
              >
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location === "all" ? "All Locations" : location}
                  </option>
                ))}
              </select>
            </div>
            {(searchTerm || selectedLocation !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedLocation("all");
                }}
                className="inline-flex items-center gap-1.5 px-4 h-11 rounded-full bg-white border border-[#E6ECEE] hover:border-[#243B42] text-xs font-medium text-[#243B42] transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Fleet Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, idx) => (
              <div
                key={idx}
                className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] p-4 animate-pulse space-y-4"
              >
                <div className="h-48 rounded-[18px] bg-[#EAF3F6]" />
                <div className="h-4 w-2/3 rounded bg-[#E6ECEE]" />
                <div className="h-10 w-full rounded-xl bg-[#E6ECEE]" />
                <div className="h-10 w-full rounded-full bg-[#E6ECEE]" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-semibold text-[#0D0D0D]">
                Available Fleet{" "}
                <span className="text-sm font-normal text-[#5C6B70]">
                  ({filteredAmbulances.length} units)
                </span>
              </h2>
            </div>

            {filteredAmbulances.length === 0 ? (
              <div className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] p-12 text-center space-y-2">
                <Truck className="w-10 h-10 text-[#9FB8C1] mx-auto mb-2" />
                <h3 className="text-base font-semibold text-[#0D0D0D]">
                  No Ambulances Found
                </h3>
                <p className="text-sm text-[#5C6B70]">
                  Try adjusting your search or location filter.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAmbulances.map((ambulance) => (
                  <AmbulanceCard key={ambulance._id} ambulance={ambulance} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Dark #243B42 Emergency Helpline Banner */}
        <div className="rounded-[28px] bg-[#243B42] text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#C5DEE6]">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-[#C5DEE6]">(Emergency Dispatch)</span>
              <h3 className="text-xl sm:text-2xl font-semibold mt-0.5">
                Need Immediate Emergency Support?
              </h3>
              <p className="text-white/70 text-sm mt-1">
                Our 24/7 helpline is always available for urgent life-support
                transfers.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-3xl font-semibold tracking-wide text-[#C5DEE6]">
              999
            </span>
            <a
              href="tel:999"
              className="group inline-flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 rounded-full bg-white text-[#243B42] hover:bg-[#C5DEE6] text-sm font-medium transition-colors"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#243B42] text-white">
                <ArrowUpRight className="w-4 h-4" />
              </span>
              <span>Call Emergency Line</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AmbulanceService;
