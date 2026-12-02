"use client";

import AmbulanceCard from "@/components/AmbulanceCard/AmbulanceCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import axios from "axios";
import {
  Clock,
  Filter,
  MapPin,
  PhoneCall,
  Search,
  Shield,
  Truck,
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
    { number: "< 10m", label: "Avg Response", icon: Shield },
    { number: "99.9%", label: "Safe Transfers", icon: MapPin },
  ];

  return (
    <div className="relative overflow-hidden min-h-screen bg-gradient-to-b from-sky-50/70 via-white to-teal-50/40">
      {/* Soft ambient healthcare background accents */}
      <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-sky-200/25 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-96 h-96 bg-teal-200/25 rounded-full blur-3xl" />

      <div className="relative z-10 container mx-auto px-4 py-14 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-sky-100/90 text-sky-800 border border-sky-200/70 px-4 py-1.5 rounded-full text-sm font-semibold mb-5">
            <Truck className="w-4 h-4 text-sky-600" />
            24/7 Emergency Medical Transport
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-4">
            Ambulance{" "}
            <span className="bg-gradient-to-r from-[#00BDE0] to-teal-600 bg-clip-text text-transparent">
              Service
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-base md:text-lg text-slate-600 leading-relaxed">
            Fast, reliable emergency medical transportation available round the
            clock. Book an ICU, AC, or life-support ambulance directly online.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card
                key={index}
                className="text-center p-5 bg-white/90 backdrop-blur-sm border border-slate-200/70 shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl"
              >
                <CardContent className="p-0">
                  <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-[#00BDE0] to-teal-600 rounded-xl flex items-center justify-center shadow-sm">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">
                    {stat.number}
                  </h3>
                  <p className="text-sm text-slate-500 font-medium">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Search and Filter Section */}
        <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/80 shadow-sm mb-10 rounded-2xl">
          <CardContent className="p-5">
            <div className="flex flex-col md:flex-row gap-3.5">
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  placeholder="Search ambulances by name or area..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-11 h-11 border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 rounded-xl"
                />
              </div>
              <div className="flex gap-2.5">
                <div className="relative min-w-[200px]">
                  <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full pl-10 pr-8 h-11 border border-slate-200 rounded-xl focus:border-sky-500 focus:outline-none bg-white text-sm text-slate-700 cursor-pointer"
                  >
                    {locations.map((location) => (
                      <option key={location} value={location}>
                        {location === "all" ? "All Locations" : location}
                      </option>
                    ))}
                  </select>
                </div>
                {(searchTerm || selectedLocation !== "all") && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedLocation("all");
                    }}
                    className="h-11 px-4 rounded-xl border-slate-200 text-slate-600"
                  >
                    Reset
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[...Array(6)].map((_, index) => (
              <Card
                key={index}
                className="animate-pulse bg-white border border-slate-200/70 rounded-2xl overflow-hidden"
              >
                <div className="h-56 bg-slate-200" />
                <CardContent className="p-6 space-y-3">
                  <div className="h-5 bg-slate-200 rounded w-3/4" />
                  <div className="h-4 bg-slate-200 rounded w-1/2" />
                  <div className="h-10 bg-slate-200 rounded-xl mt-4" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Ambulances Grid */}
        {!isLoading && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Available Ambulances{" "}
                <span className="text-base font-medium text-slate-500">
                  ({filteredAmbulances.length} units)
                </span>
              </h2>
            </div>

            {filteredAmbulances.length === 0 ? (
              <Card className="bg-white border border-slate-200/80 rounded-2xl">
                <CardContent className="p-12 text-center">
                  <Truck className="w-14 h-14 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-slate-800 mb-1">
                    No Ambulances Found
                  </h3>
                  <p className="text-slate-500">
                    Try adjusting your search criteria or location filter.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredAmbulances.map((ambulance) => (
                  <AmbulanceCard key={ambulance._id} ambulance={ambulance} />
                ))}
              </div>
            )}
          </>
        )}

        {/* Calm Emergency Contact Banner */}
        <Card className="mt-16 bg-gradient-to-r from-slate-900 via-sky-900 to-teal-900 border-0 shadow-xl text-white rounded-3xl overflow-hidden">
          <CardContent className="p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center shrink-0">
                <PhoneCall className="w-7 h-7 text-sky-300" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-1">
                  Need Immediate Emergency Support?
                </h3>
                <p className="text-sky-100/80 text-sm md:text-base">
                  Our 24/7 rapid response dispatch hotline is always available.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-extrabold tracking-wider text-sky-300">
                999
              </span>
              <a href="tel:999">
                <Button className="bg-white text-slate-900 hover:bg-sky-50 font-semibold px-6 h-11 rounded-xl cursor-pointer">
                  Call Emergency Line
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AmbulanceService;
