"use client";

export default function MainContent({ children }) {
  return (
    <main className="flex-1 overflow-y-auto bg-slate-50/70 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">{children}</div>
    </main>
  );
}
