"use client";

export default function VitaCareLogo({ variant = "light" }) {
  const isDark = variant === "dark";

  return (
    <div className="inline-flex items-center gap-2.5 select-none group shrink-0 whitespace-nowrap">
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#00BDE0] via-sky-500 to-teal-600 shadow-md shadow-sky-500/20 transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* Heart outline */}
          <path
            d="M18 30.5C18 30.5 5.5 22.8 5.5 13.5C5.5 9.6 8.6 6.5 12.5 6.5C14.9 6.5 17 7.8 18 9.7C19 7.8 21.1 6.5 23.5 6.5C27.4 6.5 30.5 9.6 30.5 13.5C30.5 22.8 18 30.5 18 30.5Z"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Medical pulse line */}
          <path
            d="M9.5 17.5H13.5L15.6 13.2L18.4 21.8L20.8 16.2L22.5 17.5H26.5"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`text-xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          Vita
          <span className="bg-gradient-to-r from-[#00BDE0] to-teal-500 bg-clip-text text-transparent">
            Care
          </span>{" "}
          <span
            className={`font-semibold ${
              isDark ? "text-sky-300" : "text-teal-600"
            }`}
          >
            Hub
          </span>
        </span>
        <span
          className={`text-[10px] font-medium tracking-widest uppercase mt-0.5 ${
            isDark ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Smart Healthcare
        </span>
      </div>
    </div>
  );
}
