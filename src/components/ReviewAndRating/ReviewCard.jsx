import { Quote, Star } from "lucide-react";

const ReviewCard = ({ name, role, review, rating }) => {
  const safeRating = Math.min(5, Math.max(1, Math.round(Number(rating) || 5)));

  return (
    <div className="h-full rounded-[24px] bg-white border border-[#E6ECEE] p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:border-[#243B42]/30 hover:shadow-[0_12px_30px_rgba(36,59,66,0.06)]">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-0.5 text-[#243B42]">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < safeRating
                    ? "fill-[#243B42] text-[#243B42]"
                    : "fill-[#E6ECEE] text-[#E6ECEE]"
                }`}
              />
            ))}
          </div>
          <Quote className="w-5 h-5 text-[#C5DEE6]" />
        </div>

        <p className="text-[15px] text-[#0D0D0D] leading-relaxed mb-6">
          &ldquo;{review}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-[#F0F4F5]">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF3F6] text-[#243B42] text-sm font-semibold">
          {(name || "P").charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#0D0D0D] truncate">
            {name || "Verified Patient"}
          </p>
          <p className="text-xs text-[#5C6B70] truncate">
            {role || "Verified Patient"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
