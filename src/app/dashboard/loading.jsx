export default function Loading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-32 rounded-[24px] bg-[#EAF3F6]/70" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="h-36 rounded-[22px] bg-white border border-[#E6ECEE]" />
        <div className="h-36 rounded-[22px] bg-white border border-[#E6ECEE]" />
        <div className="h-36 rounded-[22px] bg-white border border-[#E6ECEE]" />
      </div>
    </div>
  );
}
