import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-16"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #EEF6F9 54%, #CFE4EC 100%)",
      }}
    >
      <div className="max-w-lg w-full rounded-[28px] bg-white border border-[#E6ECEE] p-8 sm:p-10 text-center space-y-6 shadow-[0_18px_46px_rgba(36,59,66,0.09)]">
        <span className="inline-block text-xs font-medium text-[#5C6B70]">
          (404 — Page Not Found)
        </span>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.08]">
          We couldn&apos;t find{" "}
          <span className="font-editorial text-[#243B42] text-[1.12em]">
            that page
          </span>
        </h1>
        <p className="text-sm text-[#5C6B70] leading-relaxed">
          The page you&apos;re looking for may have moved or no longer exists.
          Let&apos;s get you back to finding trusted care.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E6ECEE] hover:border-[#243B42] text-sm font-medium text-[#0D0D0D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back Home
          </Link>
          <Link
            href="/alldoctor"
            className="group inline-flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 rounded-full text-white text-sm font-medium"
            style={{
              background:
                "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
            }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#243B42]">
              <ArrowUpRight className="w-4 h-4" />
            </span>
            <span>Find a Doctor</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
