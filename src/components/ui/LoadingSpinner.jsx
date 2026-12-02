"use client";

export default function LoadingSpinner({
  label = "",
  fullScreen = false,
  className = "",
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-[50vh]" : "py-10"
      } ${className}`}
      role="status"
      aria-live="polite"
    >
      <div className="relative h-8 w-8">
        <div className="absolute inset-0 rounded-full border-[2.5px] border-[#E6ECEE]" />
        <div className="absolute inset-0 rounded-full border-[2.5px] border-transparent border-t-[#243B42] border-r-[#3E859B] animate-spin" />
      </div>
      {label && (
        <p className="text-xs font-medium text-[#5C6B70] tracking-wide">
          {label}
        </p>
      )}
    </div>
  );
}
