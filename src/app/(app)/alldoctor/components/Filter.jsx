"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Search, SlidersHorizontal, Stethoscope, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import DoctorCard from "./DoctorCard";

export function Filter() {
  const searchParams = useSearchParams();
  const initialSpecialty = searchParams.get("specialty") || "";

  const [nameFilter, setNameFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState(initialSpecialty);
  const [genderFilter, setGenderFilter] = useState("");

  useEffect(() => {
    if (initialSpecialty) {
      setCategoryFilter(initialSpecialty);
    }
  }, [initialSpecialty]);

  const { data: allDoctors = [], isLoading, isError } = useQuery({
    queryKey: ["allDoctors"],
    queryFn: async () => {
      const res = await axios.get("/api/getAllDoctors");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const categories = useMemo(() => {
    return Array.from(
      new Set(allDoctors.map((doctor) => doctor.category).filter(Boolean))
    ).sort();
  }, [allDoctors]);

  const filteredDoctors = useMemo(() => {
    const q = nameFilter.trim().toLowerCase();
    return allDoctors.filter((doctor) => {
      const matchesName =
        !q ||
        (doctor.name || "").toLowerCase().includes(q) ||
        (doctor.hospital || "").toLowerCase().includes(q) ||
        (doctor.category || "").toLowerCase().includes(q) ||
        (doctor.location || "").toLowerCase().includes(q);
      const matchesCategory =
        !categoryFilter ||
        categoryFilter === "all" ||
        (doctor.category || "").toLowerCase() === categoryFilter.toLowerCase();
      const matchesGender =
        !genderFilter ||
        genderFilter === "all" ||
        (doctor.gender || "").toLowerCase() === genderFilter.toLowerCase();

      return matchesName && matchesCategory && matchesGender;
    });
  }, [allDoctors, nameFilter, categoryFilter, genderFilter]);

  const hasFilters = Boolean(
    nameFilter ||
      (categoryFilter && categoryFilter !== "all") ||
      (genderFilter && genderFilter !== "all")
  );

  const clearFilters = () => {
    setNameFilter("");
    setCategoryFilter("");
    setGenderFilter("");
  };

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5C6B70] h-4 w-4" />
            <Input
              placeholder="Search by doctor name, specialty, hospital, or city..."
              className="pl-11 h-11 rounded-full bg-white border-[#E6ECEE] focus-visible:ring-[#243B42]"
              value={nameFilter}
              onChange={(e) => setNameFilter(e.target.value)}
            />
          </div>

          {/* Selects */}
          <div className="grid grid-cols-1 sm:flex sm:flex-nowrap gap-3">
            <Select
              value={categoryFilter || "all"}
              onValueChange={(val) =>
                setCategoryFilter(val === "all" ? "" : val)
              }
            >
              <SelectTrigger className="w-full sm:w-[190px] h-11 rounded-full bg-white border-[#E6ECEE]">
                <SelectValue placeholder="All specialties" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All specialties</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={genderFilter || "all"}
              onValueChange={(val) => setGenderFilter(val === "all" ? "" : val)}
            >
              <SelectTrigger className="w-full sm:w-[155px] h-11 rounded-full bg-white border-[#E6ECEE]">
                <SelectValue placeholder="All genders" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All genders</SelectItem>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
              </SelectContent>
            </Select>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 px-4 h-11 rounded-full bg-white border border-[#E6ECEE] hover:border-[#243B42] text-xs font-medium text-[#243B42] transition-colors shrink-0"
              >
                <X className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Specialty Quick Chips */}
        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C6B70] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Specialties:
            </span>
            <button
              type="button"
              onClick={() => setCategoryFilter("")}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                !categoryFilter
                  ? "bg-[#243B42] text-white"
                  : "bg-white border border-[#E6ECEE] text-[#4A5A60] hover:border-[#243B42]/40"
              }`}
            >
              All
            </button>
            {categories.slice(0, 8).map((cat) => {
              const active =
                categoryFilter.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(active ? "" : cat)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#243B42] text-white"
                      : "bg-white border border-[#E6ECEE] text-[#4A5A60] hover:border-[#243B42]/40"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results Area */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[...Array(8)].map((_, idx) => (
            <div
              key={idx}
              className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] p-4 animate-pulse space-y-4"
            >
              <div className="aspect-[4/3.6] rounded-[18px] bg-[#EAF3F6]" />
              <div className="h-4 w-3/4 rounded bg-[#E6ECEE]" />
              <div className="h-3 w-1/2 rounded bg-[#E6ECEE]" />
              <div className="h-9 w-full rounded-full bg-[#E6ECEE]" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] p-12 text-center space-y-2">
          <p className="text-base font-semibold text-[#0D0D0D]">
            Could not load specialists
          </p>
          <p className="text-sm text-[#5C6B70]">
            Please refresh the page or try again shortly.
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-sm text-[#5C6B70]">
            <span>
              Showing{" "}
              <strong className="text-[#0D0D0D] font-semibold">
                {filteredDoctors.length}
              </strong>{" "}
              verified {filteredDoctors.length === 1 ? "specialist" : "specialists"}
            </span>
          </div>

          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredDoctors.map((doctor) => (
                <DoctorCard key={doctor._id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] py-14 px-6 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF3F6] text-[#243B42]">
                <Stethoscope className="w-6 h-6" />
              </div>
              <div>
                <p className="text-base font-semibold text-[#0D0D0D]">
                  No specialists match your search
                </p>
                <p className="text-sm text-[#5C6B70] mt-1">
                  Try adjusting your specialty, gender, or search keywords.
                </p>
              </div>
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white text-sm font-medium transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
