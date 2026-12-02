import {
  Activity,
  ArrowUpRight,
  Calendar,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Us — VitaCare Hub",
  description:
    "Learn about VitaCare Hub's mission to connect patients with verified specialists, 24/7 ambulance dispatch, community blood donors, and AI health guidance.",
};

const journeyMilestones = [
  {
    year: "2022",
    title: "The Vision Begins",
    description:
      "Founded VitaCare Hub to eliminate long hospital queues and connect families with verified specialists online.",
  },
  {
    year: "2023",
    title: "24/7 Ambulance & Blood Network",
    description:
      "Launched rapid ICU & AC ambulance dispatch alongside a real-time community blood donation request network.",
  },
  {
    year: "2024",
    title: "Ask-Med AI Integration",
    description:
      "Introduced 24/7 AI health guidance to help patients understand symptoms and pick the right department faster.",
  },
  {
    year: "2025+",
    title: "Nationwide Connected Care",
    description:
      "Serving 30,000+ patients and families with verified specialists, unified dashboards, and seamless digital care.",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Verified Specialists",
    description:
      "Every doctor profile is vetted for authentic medical credentials, hospital affiliations, and clinical specialties.",
  },
  {
    icon: Activity,
    title: "24/7 Emergency Readiness",
    description:
      "Round-the-clock ICU and AC ambulance booking alongside a responsive community blood donation network.",
  },
  {
    icon: Sparkles,
    title: "AI-Guided Clarity",
    description:
      "Ask-Med AI helps patients understand symptoms and choose the right specialist before booking.",
  },
  {
    icon: HeartHandshake,
    title: "Patient-First Approach",
    description:
      "Calm, transparent, and effortless digital healthcare designed around real families and urgent needs.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section
        className="w-full border-b border-[#E6ECEE]"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #EEF6F9 58%, #CFE4EC 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
          <span className="inline-block text-xs font-medium text-[#5C6B70] mb-2.5">
            (About VitaCare Hub)
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.08] max-w-3xl mx-auto">
            Reimagining healthcare with{" "}
            <span className="font-editorial text-[#243B42] text-[1.12em]">
              clarity & compassion
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#4A5A60] max-w-2xl mx-auto leading-relaxed">
            VitaCare Hub unites verified doctor appointments, 24/7 emergency
            ambulance dispatch, community blood donation, and AI health
            assistance in one seamless platform.
          </p>
        </div>
      </section>

      {/* Story + Staggered Bento */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF3F6] text-[#243B42] px-3.5 py-1 text-xs font-semibold">
              <HeartHandshake className="w-3.5 h-3.5" />
              Our Mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0D0D0D] leading-[1.14]">
              Transforming Healthcare with{" "}
              <span className="font-editorial text-[#243B42] text-[1.12em]">
                Compassion
              </span>
            </h2>
            <p className="text-[15px] text-[#5C6B70] leading-relaxed">
              Our mission is to improve the health and wellbeing of the
              communities we serve by providing accessible, high-quality
              healthcare services with compassion and respect.
            </p>
            <p className="text-[15px] text-[#5C6B70] leading-relaxed">
              We are committed to excellence in patient care, innovation in
              medical practices, and bringing verified doctors, 24/7 ambulance
              dispatch, and community blood donors under one trusted roof.
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/alldoctor"
                className="group inline-flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 rounded-full text-white text-sm font-medium"
                style={{
                  background:
                    "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
                }}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#243B42]">
                  <Stethoscope className="w-4 h-4" />
                </span>
                <span>Explore Specialists</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E6ECEE] hover:border-[#243B42] text-sm font-medium text-[#0D0D0D] transition-colors"
              >
                Contact Our Team
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl py-4 px-3">
              {/* Tilted MedSphere Accent Layer behind the photo */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-[26px] rotate-3 shadow-md"
                style={{
                  background:
                    "linear-gradient(135deg, #243B42 0%, #3E859B 55%, #C5DEE6 100%)",
                }}
              />
              {/* Crisp White-Bordered Foreground Image */}
              <div className="relative rounded-[24px] overflow-hidden border-[5px] border-white shadow-[0_18px_44px_rgba(36,59,66,0.16)] bg-white">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85"
                  alt="VitaCare Hub clinical consultation"
                  className="h-[300px] sm:h-[340px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey Section */}
      <section className="py-16 lg:py-24 bg-[#FAFAFA] border-t border-[#E6ECEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Tilted Clinic Image */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative mx-auto max-w-md py-4 px-3">
                <div
                  aria-hidden="true"
                  className="absolute inset-2 rounded-[26px] -rotate-3 shadow-md"
                  style={{
                    background:
                      "linear-gradient(135deg, #C5DEE6 0%, #3E859B 55%, #243B42 100%)",
                  }}
                />
                <div className="relative rounded-[24px] overflow-hidden border-[5px] border-white shadow-[0_18px_44px_rgba(36,59,66,0.16)] bg-white">
                  <img
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=85"
                    alt="Modern medical facility partnered with VitaCare Hub"
                    className="h-[320px] sm:h-[380px] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right: Journey Timeline */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF3F6] text-[#243B42] px-3.5 py-1 text-xs font-semibold">
                  <Calendar className="w-3.5 h-3.5" />
                  Our Journey
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0D0D0D] leading-[1.14]">
                  Building a healthier future,{" "}
                  <span className="font-editorial text-[#243B42] text-[1.12em]">
                    step by step
                  </span>
                </h2>
                <p className="text-[15px] text-[#5C6B70] leading-relaxed">
                  From a simple appointment booking idea to an all-in-one
                  digital healthcare ecosystem connecting patients, doctors,
                  ambulances, and blood donors.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {journeyMilestones.map((item) => (
                  <div
                    key={item.year}
                    className="rounded-[22px] bg-white border border-[#E6ECEE] p-5 space-y-2 hover:border-[#243B42]/35 transition-colors"
                  >
                    <span className="inline-block rounded-full bg-[#243B42] text-[#C5DEE6] px-3 py-0.5 text-xs font-semibold">
                      {item.year}
                    </span>
                    <h3 className="text-base font-semibold text-[#0D0D0D]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#5C6B70] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#E6ECEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-medium text-[#5C6B70]">
              (Our Pillars)
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0D0D0D]">
              What guides{" "}
              <span className="font-editorial text-[#243B42] text-[1.12em]">
                everything we build
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="rounded-[24px] bg-white border border-[#E6ECEE] p-6 space-y-4"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF3F6] text-[#243B42]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0D0D0D]">
                    {v.title}
                  </h3>
                  <p className="text-sm text-[#5C6B70] leading-relaxed">
                    {v.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
