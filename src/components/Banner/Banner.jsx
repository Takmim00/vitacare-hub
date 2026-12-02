"use client";

import { ArrowUpRight, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";

const Banner = () => {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 16%, #EBF4F7 52%, #C5DEE6 100%)",
      }}
    >
      {/* Subtle atmospheric glow behind the doctor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[8%] h-[360px] w-[360px] sm:h-[420px] sm:w-[420px] rounded-full bg-white/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-6%] bottom-[-10%] h-[280px] w-[360px] rounded-full bg-[#C5DEE6]/60 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 lg:pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 items-end">
          {/* Left Column: Headline, CTAs, and Hairline Divider Strip */}
          <div className="lg:col-span-6 pt-2 lg:pt-12 pb-4 sm:pb-8 lg:pb-16 text-center lg:text-left z-10">
            <h1 className="text-[38px] sm:text-[52px] lg:text-[54px] xl:text-[60px] font-semibold tracking-[-0.035em] text-[#0D0D0D] leading-[1.06]">
              Your Health
              <br />
              <span className="sm:whitespace-nowrap">
                Deserves the{" "}
                <span className="font-editorial text-[#0D0D0D] text-[1.12em]">
                  right
                </span>
              </span>
              <br />
              <span className="font-editorial text-[#0D0D0D] text-[1.12em]">
                specialist
              </span>
            </h1>

            <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[16px] text-[#4A5A60] leading-relaxed max-w-[380px] sm:max-w-[400px] mx-auto lg:mx-0">
              Connect with top rated doctors who listen and prioritize your
              health journey
            </p>

            {/* Dual Pill CTAs */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                href="/alldoctor"
                className="group inline-flex items-center gap-2.5 pl-1.5 pr-5 sm:pr-6 py-1.5 rounded-full text-white text-sm font-medium shadow-[0_8px_22px_rgba(36,59,66,0.22)] hover:shadow-[0_10px_26px_rgba(36,59,66,0.3)] transition-all duration-200"
                style={{
                  background:
                    "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
                }}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#243B42] transition-transform duration-200 group-hover:scale-105">
                  <Search className="w-4 h-4" />
                </span>
                <span>Find a Doctor</span>
              </Link>

              <Link
                href="/ask-med"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#FAFAFA] text-[#0D0D0D] text-sm font-medium shadow-[0_4px_16px_rgba(36,59,66,0.07)] transition-colors"
              >
                <ArrowUpRight className="w-4 h-4 text-[#243B42] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>How it Works</span>
              </Link>
            </div>

            {/* Bottom 2-Column Strip with Vertical Divider */}
            <div className="mt-8 sm:mt-12 lg:mt-14 grid grid-cols-2 gap-4 sm:gap-0 max-w-[440px] mx-auto lg:mx-0 text-left">
              <div className="pr-3 sm:pr-6 border-r border-[#243B42]/20">
                <p className="text-[13.5px] sm:text-[14px] font-semibold text-[#0D0D0D]">
                  Free Checkup
                </p>
                <p className="mt-1 text-[11.5px] sm:text-[12px] text-[#4A5A60] leading-relaxed">
                  Comprehensive evaluation with no upfront costs. Limited time
                  offer.
                </p>
              </div>
              <div className="pl-2 sm:pl-6">
                <p className="text-[13.5px] sm:text-[14px] font-semibold text-[#0D0D0D]">
                  Custom Treatment Plan
                </p>
                <p className="mt-1 text-[11.5px] sm:text-[12px] text-[#4A5A60] leading-relaxed">
                  From diagnosis to recovery, we map every step for your unique
                  needs.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Prominent Cutout Doctor Flush at Bottom + Responsive Cards */}
          <div className="lg:col-span-6 relative flex flex-col items-center lg:items-end justify-end sm:min-h-[500px] lg:min-h-[600px]">
            <div className="relative w-full max-w-[340px] sm:max-w-[560px] lg:max-w-[660px] flex justify-center items-end">
              <img
                src="/images/hero-doctor-cutout.png?v=2"
                alt="Friendly specialist doctor at VitaCare Hub"
                className="w-full max-w-[310px] sm:max-w-[520px] lg:max-w-[620px] lg:scale-[1.06] origin-bottom h-auto object-contain object-bottom select-none pointer-events-none"
              />

              {/* Desktop / Tablet Floating Cards (Hidden on < sm so they NEVER cover doctor's face/arms on mobile) */}
              <div className="hidden sm:block absolute -left-4 lg:-left-12 bottom-36 max-w-[228px] rounded-[20px] bg-white/95 backdrop-blur-md p-3.5 shadow-[0_14px_34px_rgba(36,59,66,0.11)] border border-white">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex -space-x-2">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80"
                      alt="Patient"
                      className="h-7 w-7 rounded-full object-cover ring-2 ring-white"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80"
                      alt="Patient"
                      className="h-7 w-7 rounded-full object-cover ring-2 ring-white"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80"
                      alt="Patient"
                      className="h-7 w-7 rounded-full object-cover ring-2 ring-white"
                    />
                  </div>
                  <span className="inline-flex items-center justify-center rounded-full bg-[#3E859B] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    30M+
                  </span>
                </div>
                <p className="text-[11px] text-[#4A5A60] leading-snug">
                  Join millions who found the right doctor for their unique
                  health needs.
                </p>
              </div>

              <div className="hidden sm:flex absolute right-0 lg:-right-2 top-[43%] max-w-[218px] items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-md px-3.5 py-2.5 shadow-[0_14px_34px_rgba(36,59,66,0.10)] border border-white">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#243B42] text-white">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <p className="text-[11px] font-medium text-[#0D0D0D] leading-snug">
                  Your full medical history available to every clinician
                </p>
              </div>

              <div className="hidden sm:flex absolute right-2 bottom-8 max-w-[265px] rounded-[20px] bg-white/95 backdrop-blur-md p-3 shadow-[0_14px_34px_rgba(36,59,66,0.12)] border border-white items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=120&q=80"
                  alt="Virtual care specialist"
                  className="h-12 w-12 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[11.5px] font-semibold text-[#0D0D0D] leading-tight">
                    24/7 Virtual Care Team at Your Service
                  </p>
                  <p className="text-[10.5px] text-[#5C6B70] mt-1 leading-tight">
                    Board certified doctors available anytime
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Mobile-Only Trust Cards Strip (No Overlap on Doctor Portrait) */}
            <div className="sm:hidden w-full grid grid-cols-2 gap-2.5 pb-5 -mt-3 relative z-10">
              <div className="rounded-2xl bg-white/95 backdrop-blur-md p-3 shadow-[0_8px_22px_rgba(36,59,66,0.10)] border border-white">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <div className="flex -space-x-1.5">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&q=80"
                      alt="Patient"
                      className="h-5 w-5 rounded-full object-cover ring-1 ring-white"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&q=80"
                      alt="Patient"
                      className="h-5 w-5 rounded-full object-cover ring-1 ring-white"
                    />
                  </div>
                  <span className="rounded-full bg-[#3E859B] px-2 py-0.5 text-[10px] font-semibold text-white">
                    30M+
                  </span>
                </div>
                <p className="text-[10.5px] text-[#4A5A60] leading-snug">
                  Trusted by patients worldwide
                </p>
              </div>

              <div className="rounded-2xl bg-white/95 backdrop-blur-md p-3 shadow-[0_8px_22px_rgba(36,59,66,0.10)] border border-white flex items-center gap-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#243B42] text-white">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <p className="text-[10.5px] font-medium text-[#0D0D0D] leading-snug">
                  24/7 Verified Care Team
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
