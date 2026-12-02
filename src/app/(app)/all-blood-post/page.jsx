"use client";

import BloodDonateForm from "@/components/BloodDonateForm/BloodDonateForm";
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
import { formatDistanceToNow } from "date-fns";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Droplet,
  MapPin,
  Phone,
  Plus,
  Search,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const urgencyLevels = ["Immediate", "Urgent", "High"];

function safeTimeAgo(dateVal) {
  if (!dateVal) return "Recently";
  const d = new Date(dateVal);
  if (Number.isNaN(d.getTime())) return "Recently";
  return formatDistanceToNow(d, { addSuffix: true });
}

const getUrgencyStyle = (urgency) => {
  switch ((urgency || "").toLowerCase()) {
    case "immediate":
      return "bg-red-50 text-red-700 border-red-200";
    case "urgent":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "high":
      return "bg-orange-50 text-orange-700 border-orange-200";
    default:
      return "bg-[#EAF3F6] text-[#243B42] border-[#C5DEE6]";
  }
};

const BloodPostsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [bloodTypeFilter, setBloodTypeFilter] = useState("all");
  const [urgencyFilter, setUrgencyFilter] = useState("all");
  const [selectedPost, setSelectedPost] = useState(null);
  const [open, setOpen] = useState(false);

  const { data = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["bloodPosts"],
    queryFn: async () => {
      const res = await axios.get("/api/allBloodPosts");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.filter((post) => {
      const matchesSearch =
        !q ||
        (post.patientName || "").toLowerCase().includes(q) ||
        (post.hospital || "").toLowerCase().includes(q) ||
        (post.location || "").toLowerCase().includes(q) ||
        (post.bloodType || "").toLowerCase().includes(q);
      const matchesBloodType =
        bloodTypeFilter === "all" || post.bloodType === bloodTypeFilter;
      const matchesUrgency =
        urgencyFilter === "all" ||
        (post.urgencyLevel || "").toLowerCase() === urgencyFilter.toLowerCase();

      return matchesSearch && matchesBloodType && matchesUrgency;
    });
  }, [data, searchQuery, bloodTypeFilter, urgencyFilter]);

  const hasFilters = Boolean(
    searchQuery || bloodTypeFilter !== "all" || urgencyFilter !== "all"
  );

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-block text-xs font-medium text-[#5C6B70] mb-2">
              (Community Blood Network)
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.08]">
              Urgent{" "}
              <span className="font-editorial text-[#243B42] text-[1.12em]">
                Blood
              </span>{" "}
              Requests
            </h1>
            <p className="mt-3 text-sm sm:text-[15.5px] text-[#4A5A60]">
              Respond to active blood donation requests in your community or post
              an urgent request for a patient in need.
            </p>
          </div>

          <Link
            href="/blood"
            className="group inline-flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 rounded-full text-white text-sm font-medium shadow-[0_8px_22px_rgba(36,59,66,0.2)] self-start md:self-auto"
            style={{
              background:
                "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
            }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#243B42]">
              <Plus className="w-4 h-4" />
            </span>
            <span>Post Blood Request</span>
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        {/* Filter Bar */}
        <div className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5C6B70] w-4 h-4" />
              <Input
                placeholder="Search by patient name, hospital, location, or blood group..."
                className="pl-11 h-11 rounded-full bg-white border-[#E6ECEE]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:flex sm:flex-nowrap gap-3">
              <Select value={bloodTypeFilter} onValueChange={setBloodTypeFilter}>
                <SelectTrigger className="w-full sm:w-[170px] h-11 rounded-full bg-white border-[#E6ECEE]">
                  <SelectValue placeholder="Blood type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Blood Types</SelectItem>
                  {bloodTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
                <SelectTrigger className="w-full sm:w-[175px] h-11 rounded-full bg-white border-[#E6ECEE]">
                  <SelectValue placeholder="Urgency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Urgency Levels</SelectItem>
                  {urgencyLevels.map((level) => (
                    <SelectItem key={level} value={level.toLowerCase()}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setBloodTypeFilter("all");
                    setUrgencyFilter("all");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 h-11 rounded-full bg-white border border-[#E6ECEE] hover:border-[#243B42] text-xs font-medium text-[#243B42]"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Blood Group Quick Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setBloodTypeFilter("all")}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                bloodTypeFilter === "all"
                  ? "bg-[#243B42] text-white"
                  : "bg-white border border-[#E6ECEE] text-[#4A5A60] hover:border-[#243B42]/40"
              }`}
            >
              All Groups
            </button>
            {bloodTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() =>
                  setBloodTypeFilter(bloodTypeFilter === type ? "all" : type)
                }
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  bloodTypeFilter === type
                    ? "bg-[#243B42] text-white"
                    : "bg-white border border-[#E6ECEE] text-[#243B42] hover:border-[#243B42]/40"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Blood Posts Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, idx) => (
              <div
                key={idx}
                className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] p-6 animate-pulse space-y-4"
              >
                <div className="h-8 w-20 rounded-full bg-[#EAF3F6]" />
                <div className="h-5 w-3/4 rounded bg-[#E6ECEE]" />
                <div className="h-16 w-full rounded bg-[#E6ECEE]" />
                <div className="h-10 w-full rounded-full bg-[#E6ECEE]" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] p-12 text-center">
            <p className="text-base font-semibold text-[#0D0D0D]">
              Unable to load blood requests right now.
            </p>
          </div>
        ) : filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <div
                key={post._id}
                className="rounded-[24px] bg-white border border-[#E6ECEE] hover:border-[#243B42]/35 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(36,59,66,0.08)]"
              >
                <div className="space-y-4">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#243B42] text-white px-3.5 py-1 text-sm font-semibold">
                      <Droplet className="w-3.5 h-3.5 text-[#C5DEE6] fill-[#C5DEE6]" />
                      <span>{post.bloodType || "N/A"}</span>
                      <span className="text-xs font-normal text-white/75">
                        · {post.unitsNeeded || 1}{" "}
                        {Number(post.unitsNeeded) === 1 ? "unit" : "units"}
                      </span>
                    </div>

                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${getUrgencyStyle(
                        post.urgencyLevel
                      )}`}
                    >
                      {post.urgencyLevel || "Standard"}
                    </span>
                  </div>

                  {/* Patient & Location */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#0D0D0D]">
                      {post.patientName}
                    </h3>
                    <p className="flex items-center gap-1.5 text-xs text-[#5C6B70] mt-1">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>Posted {safeTimeAgo(post.postedAt)}</span>
                    </p>
                  </div>

                  {/* Details */}
                  <div className="rounded-2xl bg-[#FAFAFA] border border-[#E6ECEE] p-3.5 space-y-2 text-xs text-[#4A5A60]">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#243B42] shrink-0 mt-0.5" />
                      <span>
                        {post.hospital ? `${post.hospital}, ` : ""}
                        {post.location}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#243B42] shrink-0" />
                      <span>Contact: {post.contactName}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#243B42] shrink-0" />
                      <span>{post.contactPhone}</span>
                    </p>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="pt-5 mt-5 border-t border-[#F0F4F5]">
                  {post.isDonate ? (
                    <div className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 py-2.5 text-xs font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      Donor Responded
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPost(post);
                        setOpen(true);
                      }}
                      className="group flex w-full items-center justify-between rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white pl-5 pr-1.5 py-1.5 text-xs font-semibold transition-colors"
                    >
                      <span>Donate Blood</span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#243B42]">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] py-14 px-6 text-center space-y-3">
            <p className="text-base font-semibold text-[#0D0D0D]">
              No blood donation requests match your filters
            </p>
            <p className="text-sm text-[#5C6B70]">
              Try adjusting your blood group, urgency level, or search term.
            </p>
          </div>
        )}
      </div>

      <BloodDonateForm
        open={open}
        setOpen={setOpen}
        post={selectedPost}
        refetch={refetch}
      />
    </div>
  );
};

export default BloodPostsPage;
