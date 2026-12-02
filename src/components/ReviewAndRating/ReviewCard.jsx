"use client";

import { Card } from "@/components/ui/card";
import { CheckCircle2, Quote, Star } from "lucide-react";

const ReviewCard = ({ name = "Patient", role = "Verified Patient", review, rating = 5 }) => {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <Card className="h-full min-h-[260px] bg-white border border-slate-200/90 shadow-none hover:shadow-md transition-shadow duration-200 rounded-xl overflow-hidden flex flex-col justify-between">
      {/* Body */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                className={`w-4 h-4 ${
                  index < rating
                    ? "fill-amber-400 text-amber-400"
                    : "fill-slate-200 text-slate-200"
                }`}
              />
            ))}
          </div>
          <Quote className="w-5 h-5 text-teal-600/30" />
        </div>

        <p className="text-slate-600 text-sm leading-relaxed line-clamp-4 flex-1">
          &ldquo;{review}&rdquo;
        </p>
      </div>

      {/* Bottom Reviewer Layout */}
      <div className="bg-slate-50/90 border-t border-slate-100 px-6 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-full bg-teal-50 border border-teal-200/70 text-teal-800 font-semibold text-sm flex items-center justify-center shrink-0">
            {initials || "P"}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-sm text-slate-900 truncate">
              {name}
            </h3>
            <p className="text-xs text-teal-700 font-medium inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 shrink-0" />
              {role}
            </p>
          </div>
        </div>

        <span className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-md px-2 py-1 shrink-0">
          {Number(rating).toFixed(1)} / 5
        </span>
      </div>
    </Card>
  );
};

export default ReviewCard;
