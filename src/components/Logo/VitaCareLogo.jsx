"use client";

export default function VitaCareLogo({ variant = "light" }) {
  const isDark = variant === "dark";

  return (
    <div className="inline-flex items-center gap-2.5 select-none shrink-0 whitespace-nowrap">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            d="M12 20.5C12 20.5 3.5 15.2 3.5 8.8C3.5 6.1 5.6 4 8.3 4C10 4 11.4 4.9 12 6.2C12.6 4.9 14 4 15.7 4C18.4 4 20.5 6.1 20.5 8.8C20.5 15.2 12 20.5 12 20.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 11.5H9.5L10.8 9L12.6 14L14.1 10.7L15 11.5H17"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`text-lg font-bold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          VitaCare{" "}
          <span className={isDark ? "text-teal-400" : "text-teal-700"}>
            Hub
          </span>
        </span>
        <span
          className={`text-[10px] font-medium tracking-wider uppercase mt-0.5 ${
            isDark ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Healthcare
        </span>
      </div>
    </div>
  );
}
