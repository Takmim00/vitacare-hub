"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";

const TopRatedDoctorsCard = ({ doctor }) => {
  const { id, image, name, designation, location, specialists, hospital } =
    doctor;

  return (
    <div className="group h-full rounded-[24px] bg-white p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_12px_30px_rgba(0,0,0,0.14)]">
      <div>
        {/* Portrait */}
        <div className="relative rounded-[18px] overflow-hidden bg-[#EAF3F6] aspect-[4/3.6] mb-4">
          <img
            src={image || "/placeholder.svg"}
            alt={name || "Specialist doctor"}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          {specialists && (
            <span className="absolute top-3 left-3 rounded-full bg-white/92 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-[#243B42]">
              {specialists}
            </span>
          )}
        </div>

        {/* Info */}
        <div className="px-1 space-y-1.5">
          <h3 className="text-lg font-semibold text-[#0D0D0D] line-clamp-1">
            {name}
          </h3>
          <p className="text-xs font-medium text-[#243B42] line-clamp-1">
            {designation || "Board-Certified Specialist"}
          </p>
          {(hospital || location) && (
            <p className="flex items-center gap-1.5 text-xs text-[#5C6B70] pt-1 line-clamp-1">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[#5C6B70]" />
              <span className="truncate">{hospital || location}</span>
            </p>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="pt-4 mt-4 border-t border-[#F0F4F5]">
        <Link
          href={`/alldoctor/${id}`}
          className="group/btn flex w-full items-center justify-between rounded-full bg-[#FAFAFA] hover:bg-[#243B42] text-[#0D0D0D] hover:text-white border border-[#E6ECEE] hover:border-[#243B42] pl-4 pr-1.5 py-1.5 text-xs font-semibold transition-all duration-200"
        >
          <span>Book Appointment</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#243B42] text-white group-hover/btn:bg-white group-hover/btn:text-[#243B42] transition-colors">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>
    </div>
  );
};

export default TopRatedDoctorsCard;
