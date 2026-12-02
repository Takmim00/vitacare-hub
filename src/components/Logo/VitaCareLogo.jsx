"use client";

export default function VitaCareLogo({ variant = "light" }) {
  const isDark = variant === "dark";

  return (
    <div className="inline-flex items-center gap-2.5 select-none shrink-0 whitespace-nowrap group">
      {/* Bespoke Symmetric V-Heart + AI Spark Brand Mark */}
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] transition-all duration-300 group-hover:scale-105 ${
          isDark
            ? "shadow-[0_6px_18px_rgba(0,0,0,0.22)] ring-1 ring-white/20"
            : "shadow-[0_6px_18px_rgba(36,59,66,0.22)] ring-1 ring-[#243B42]/10"
        }`}
        style={{
          background: isDark
            ? "linear-gradient(145deg, #F0F8FA 0%, #C5DEE6 100%)"
            : "linear-gradient(145deg, #15262C 0%, #243B42 52%, #3B7183 100%)",
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[1px] rounded-[12px] border border-white/20"
        />

        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-9 relative z-10"
          aria-hidden="true"
        >
          {/* Left Arm of Symmetric V-Heart */}
          <rect
            x="26.5"
            y="19"
            width="11"
            height="33"
            rx="5.5"
            transform="rotate(-28 32 46.5)"
            fill={isDark ? "#243B42" : "#FFFFFF"}
          />

          {/* Right Arm of Symmetric V-Heart */}
          <rect
            x="26.5"
            y="19"
            width="11"
            height="33"
            rx="5.5"
            transform="rotate(28 32 46.5)"
            fill={isDark ? "#3B7183" : "#C5DEE6"}
          />

          {/* Smart AI Precision 4-Point Spark */}
          <path
            d="M32 10.5C32.45 14.35 34.15 16.05 38 16.5C34.15 16.95 32.45 18.65 32 22.5C31.55 18.65 29.85 16.95 26 16.5C29.85 16.05 31.55 14.35 32 10.5Z"
            fill={isDark ? "#243B42" : "#C5DEE6"}
          />
        </svg>
      </div>

      {/* Editorial Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`text-[19.5px] font-semibold tracking-[-0.03em] flex items-baseline gap-1 ${
            isDark ? "text-white" : "text-[#0D0D0D]"
          }`}
        >
          <span>VitaCare</span>
          <span
            className={`font-editorial text-[22px] tracking-normal ${
              isDark ? "text-[#C5DEE6]" : "text-[#243B42]"
            }`}
          >
            Hub
          </span>
        </span>
        <span
          className={`text-[9.5px] font-medium tracking-[0.16em] uppercase mt-0.5 ${
            isDark ? "text-[#C5DEE6]/75" : "text-[#5C6B70]"
          }`}
        >
          Smart Healthcare
        </span>
      </div>
    </div>
  );
}
