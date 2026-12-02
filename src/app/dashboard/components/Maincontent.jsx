"use client";

export default function MainContent({ children }) {
  return (
    <main className="flex-1 bg-[#FAFAFA] p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto pb-8">{children}</div>
    </main>
  );
}
