"use client";

import AmbulanceCard from "@/components/AmbulanceCard/AmbulanceCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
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
    <div className="min-h-screen bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Header Section */}
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-800 border border-teal-200/80 px-3.5 py-1 rounded-full text-xs font-semibold">
            <Truck className="w-3.5 h-3.5 text-teal-700" />
            24/7 Medical Transport
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900">
            Ambulance Service
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Reliable emergency medical transportation available round the clock.
            Search by area and book an ICU, AC, or life-support ambulance directly online.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card
                key={index}
                className="bg-white border border-slate-200 shadow-none rounded-xl"
              >
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="w-11 h-11 bg-teal-50 text-teal-700 rounded-lg flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900 leading-tight">
                      {stat.number}
                    </p>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Search and Filter Section */}
        <Card className="bg-white border border-slate-200 shadow-none rounded-xl">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search ambulances by name or area..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-11 border-slate-200 focus:border-teal-600 rounded-lg"
                />
              </div>
              <div className="flex gap-2.5">
                <div className="relative min-w-[200px]">
                  <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full pl-10 pr-8 h-11 border border-slate-200 rounded-lg focus:border-teal-600 focus:outline-none bg-white text-sm text-slate-700 cursor-pointer"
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
                    className="h-11 px-4 rounded-lg border-slate-200 text-slate-600"
                  >
                    Reset
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {isLoading && <LoadingSpinner label="Loading available ambulances..." />}

        {/* Ambulances Grid */}
        {!isLoading && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                Available Ambulances{" "}
                <span className="text-sm font-medium text-slate-500">
                  ({filteredAmbulances.length} units)
                </span>
              </h2>
            </div>

            {filteredAmbulances.length === 0 ? (
              <Card className="bg-white border border-slate-200 rounded-xl shadow-none">
                <CardContent className="p-12 text-center">
                  <Truck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-slate-800 mb-1">
                    No Ambulances Found
                  </h3>
                  <p className="text-sm text-slate-500">
                    Try adjusting your search or location filter.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAmbulances.map((ambulance) => (
                  <AmbulanceCard key={ambulance._id} ambulance={ambulance} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Emergency Contact Banner */}
        <Card className="bg-slate-900 border-0 text-white rounded-2xl">
          <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center shrink-0">
                <PhoneCall className="w-6 h-6 text-teal-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-0.5">
                  Need Immediate Emergency Support?
                </h3>
                <p className="text-slate-300 text-sm">
                  Our 24/7 dispatch helpline is always available for urgent transfers.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold tracking-wide text-teal-400">
                999
              </span>
              <a href="tel:999">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white font-medium px-6 h-10 rounded-lg cursor-pointer">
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
