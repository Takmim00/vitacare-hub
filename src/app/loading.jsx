export default function Loading() {
  return (
    <div className="w-full min-h-[60vh] bg-white">
      {/* Sleek Top Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 z-[100] h-[3px] bg-[#EAF3F6] overflow-hidden">
        <div className="h-full w-1/3 bg-gradient-to-r from-[#243B42] via-[#3E859B] to-[#C5DEE6] animate-pulse rounded-full" />
      </div>

      {/* Subtle Content Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 animate-pulse">
        <div className="h-8 w-56 rounded-full bg-[#EAF3F6]" />
        <div className="h-4 w-96 max-w-full rounded-full bg-[#FAFAFA]" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
          <div className="h-48 rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE]" />
          <div className="h-48 rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE]" />
          <div className="h-48 rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE]" />
        </div>
      </div>
    </div>
  );
}
