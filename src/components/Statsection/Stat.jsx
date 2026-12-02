"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";

const Stat = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: (About us) + Editorial Paragraph + Bottom Community Row */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="space-y-4">
              <span className="inline-block text-xs font-medium text-[#5C6B70]">
                (About us)
              </span>

              <h2 className="text-[24px] sm:text-[28px] lg:text-[30px] font-medium tracking-[-0.02em] text-[#0D0D0D] leading-[1.32]">
                Our dedicated medical team of highly experienced doctors and
                specialists is committed to your unique health journey.
                Experience healthcare made effortless with our patient-first
                approach.
              </h2>
            </div>

            {/* Bottom Community Block */}
            <div className="space-y-3.5">
              <p className="text-sm font-medium text-[#0D0D0D]">
                Join the VitaCare Community
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <div className="flex items-center -space-x-2">
                  <img
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=80&q=80"
                    alt="Community member"
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-white"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80"
                    alt="Community member"
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-white"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&q=80"
                    alt="Community member"
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-white"
                  />
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3E859B] text-white ring-2 ring-white">
                    <Plus className="w-4 h-4" />
                  </span>
                </div>

                <Link
                  href="/register"
                  className="group inline-flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 rounded-full text-white text-sm font-medium shadow-[0_8px_20px_rgba(36,59,66,0.2)] transition-all"
                  style={{
                    background:
                      "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
                  }}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#243B42] transition-transform duration-200 group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <span>Join Membership</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Exact MedSphere Staggered 2-Column Masonry Bento Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Sub-column 1: Short Light Card + Tall Dark Teal Card */}
            <div className="flex flex-col gap-4">
              <div className="rounded-[22px] bg-[#F7F9FA] p-6 sm:p-7 flex flex-col justify-between min-h-[156px]">
                <p className="text-5xl sm:text-[52px] font-semibold tracking-tight text-[#0D0D0D] leading-none">
                  5k+
                </p>
                <p className="text-xs sm:text-[13px] text-[#5C6B70] mt-6">
                  Expert Medical Professionals
                </p>
              </div>

              <div className="rounded-[22px] bg-[#243B42] text-white p-6 sm:p-7 flex flex-col justify-between flex-1 min-h-[250px]">
                <p className="text-5xl sm:text-[52px] font-semibold tracking-tight text-white leading-none">
                  100%
                </p>
                <p className="text-xs sm:text-[13px] text-white/75 mt-8">
                  Quality Commitment
                </p>
              </div>
            </div>

            {/* Sub-column 2: Tall Consultation Photo + Short Black Card */}
            <div className="flex flex-col gap-4">
              <div className="rounded-[22px] overflow-hidden flex-1 min-h-[250px] bg-[#EAF3F6]">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=85"
                  alt="Doctor caring for patient"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="rounded-[22px] bg-[#0D0D0D] text-white p-6 sm:p-7 flex flex-col justify-between min-h-[156px]">
                <p className="text-5xl sm:text-[52px] font-semibold tracking-tight text-white leading-none">
                  12+
                </p>
                <p className="text-xs sm:text-[13px] text-white/65 mt-6">
                  Years of Trust
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stat;
