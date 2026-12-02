"use client";

import { Activity, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";

const WhyChooseUs = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <span className="inline-block text-xs font-medium text-[#5C6B70]">
            (Why Choose Us)
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.1]">
            The{" "}
            <span className="font-editorial text-[#0D0D0D] text-[1.12em]">
              Right Specialist
            </span>
            <br />
            Makes All the Difference
          </h2>
        </div>

        {/* 3-Column MedSphere Bento Cards (Light | Ice-Blue Feature | Light) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {/* Left Card: AI-Optimized Accuracy */}
          <Link
            href="/ask-med"
            className="group rounded-[26px] bg-[#FAFAFA] border border-[#E6ECEE] hover:border-[#243B42]/30 p-7 min-h-[270px] flex flex-col justify-between transition-all duration-300 hover:shadow-[0_14px_34px_rgba(36,59,66,0.06)]"
          >
            <div className="flex justify-end">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#E6ECEE] text-[#243B42] group-hover:bg-[#243B42] group-hover:text-white transition-colors">
                <Sparkles className="w-4 h-4" />
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-[#0D0D0D]">
                AI-Optimized Accuracy
              </h3>
              <p className="text-xs sm:text-[13px] text-[#5C6B70] leading-relaxed">
                Ask-Med AI guides your symptoms and connects you with the right
                clinical department in seconds.
              </p>
            </div>
          </Link>

          {/* Center Highlight Card: Soft Ice-Blue Gradient (Your Evolving Care Plan) */}
          <Link
            href="/dashboard"
            className="group relative overflow-hidden rounded-[26px] p-7 min-h-[290px] flex flex-col justify-between border border-[#C5DEE6] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(36,59,66,0.12)]"
            style={{
              background:
                "linear-gradient(155deg, #EEF6F9 0%, #D5E8EF 48%, #B9D7E2 100%)",
            }}
          >
            {/* Subtle decorative DNA / geometric wave accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              fill="none"
              className="pointer-events-none absolute -right-8 -bottom-8 w-52 h-52 text-[#243B42]/12"
            >
              <circle
                cx="110"
                cy="110"
                r="82"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              <circle
                cx="110"
                cy="110"
                r="52"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M45 145C80 120 140 100 175 75M45 95C85 115 135 125 175 145"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative space-y-2 max-w-[260px]">
              <h3 className="text-xl font-semibold text-[#0D0D0D]">
                Your Evolving Care Plan
              </h3>
              <p className="text-xs sm:text-[13px] text-[#354B52] leading-relaxed">
                Dynamic appointment tracking, emergency ambulance bookings, and
                blood requests that adapt as your health needs change.
              </p>
            </div>

            <div className="relative flex justify-end pt-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#243B42] shadow-sm group-hover:bg-[#243B42] group-hover:text-white transition-all">
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:rotate-45" />
              </span>
            </div>
          </Link>

          {/* Right Card: Always-On Monitoring */}
          <Link
            href="/ambulance"
            className="group rounded-[26px] bg-[#FAFAFA] border border-[#E6ECEE] hover:border-[#243B42]/30 p-7 min-h-[270px] flex flex-col justify-between transition-all duration-300 hover:shadow-[0_14px_34px_rgba(36,59,66,0.06)]"
          >
            <div className="flex justify-end">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#E6ECEE] text-[#243B42] group-hover:bg-[#243B42] group-hover:text-white transition-colors">
                <Activity className="w-4 h-4" />
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-[#0D0D0D]">
                Always-On Emergency Care
              </h3>
              <p className="text-xs sm:text-[13px] text-[#5C6B70] leading-relaxed">
                24/7 ambulance dispatch and community blood donor network ready
                whenever urgent care matters most.
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
