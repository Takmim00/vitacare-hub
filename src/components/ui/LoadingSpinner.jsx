"use client";

export default function LoadingSpinner({
  label = "Loading...",
  fullScreen = false,
  className = "",
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-[60vh]" : "py-12"
      } ${className}`}
      role="status"
      aria-live="polite"
    >
      <div className="h-9 w-9 rounded-full border-[3px] border-slate-200 border-t-teal-700 animate-spin" />
      {label && (
        <p className="text-sm font-medium text-slate-500">{label}</p>
      )}
    </div>
  );
}
