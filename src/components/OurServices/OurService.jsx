"use client";

import { Ambulance, ArrowUpRight, Droplets, Sparkles } from "lucide-react";
import Link from "next/link";

const categories = [
  {
    name: "Cardiology",
    description:
      "Preventive cardiology and advanced intervention strategies tailored to your circulatory health.",
    tags: ["Heart Health", "Hypertension", "ECG Analysis"],
  },
  {
    name: "Neurology",
    description:
      "Preventive neurology and advanced diagnostic care tailored to brain and nervous system health.",
    tags: ["Migraines", "Nerve Disorders", "Stroke Care"],
  },
  {
    name: "Pediatrics",
    description:
      "Dedicated preventive checkups and gentle specialist care tailored to every stage of childhood.",
    tags: ["Growth Tracking", "Vaccinations", "Child Development"],
  },
  {
    name: "Orthopedics",
    description:
      "Precision bone, joint, and sports injury care designed to restore strength and mobility.",
    tags: ["Fracture", "Arthroscopy", "Knee Pain"],
  },
];

const quickServices = [
  {
    title: "24/7 Emergency Ambulance",
    subtitle: "Fast ICU & AC dispatch",
    href: "/ambulance",
    icon: Ambulance,
  },
  {
    title: "Community Blood Bank",
    subtitle: "Urgent requests & donors",
    href: "/all-blood-post",
    icon: Droplets,
  },
  {
    title: "Ask-Med AI Assistant",
    subtitle: "Instant symptom guidance",
    href: "/ask-med",
    icon: Sparkles,
  },
];

const OurService = () => {
  return (
    <section className="py-16 lg:py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered MedSphere Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <span className="inline-block text-xs font-medium text-[#5C6B70]">
            (Category)
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.1]">
            <span className="font-editorial text-[#0D0D0D] text-[1.12em]">
              Find Your Specialist
            </span>
            <br />
            Precision Care for Every Need
          </h2>
        </div>

        {/* 4-Column White-to-Ice-Blue Gradient Specialty Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/alldoctor?specialty=${encodeURIComponent(cat.name)}`}
              className="group rounded-[24px] p-6 min-h-[265px] flex flex-col justify-between border border-[#E6ECEE] hover:border-[#243B42]/35 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(36,59,66,0.09)]"
              style={{
                background:
                  "linear-gradient(180deg, #FFFFFF 0%, #F7FBFC 44%, #CFE4EC 100%)",
              }}
            >
              <div>
                <div className="flex justify-end mb-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full text-[#243B42] group-hover:bg-[#243B42] group-hover:text-white transition-all">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:rotate-45" />
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#0D0D0D] mb-2">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#4A5A60] leading-relaxed mb-6">
                  {cat.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {cat.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#243B42] shadow-[0_2px_6px_rgba(36,59,66,0.05)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>

        {/* Subtle Quick-Access Strip for Ambulance, Blood & AI */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickServices.map((srv) => {
            const Icon = srv.icon;
            return (
              <Link
                key={srv.title}
                href={srv.href}
                className="group flex items-center justify-between gap-4 rounded-2xl bg-white border border-[#E6ECEE] hover:border-[#243B42]/35 px-5 py-3.5 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F6] text-[#243B42]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0D0D0D] truncate">
                      {srv.title}
                    </p>
                    <p className="text-xs text-[#5C6B70] truncate">
                      {srv.subtitle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[#5C6B70] group-hover:text-[#243B42] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurService;
