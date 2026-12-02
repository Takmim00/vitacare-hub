"use client";

import { ArrowUpRight, Building2, MapPin } from "lucide-react";
import Link from "next/link";

const DoctorCard = ({ doctor }) => {
  const { _id, name, category, degree, hospital, location, gender, imageLink } =
    doctor;

  return (
    <div className="group h-full rounded-[24px] bg-white border border-[#E6ECEE] hover:border-[#243B42]/40 p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(36,59,66,0.09)]">
      <div>
        {/* Portrait */}
        <div className="relative rounded-[18px] overflow-hidden bg-[#EAF3F6] aspect-[4/3.6] mb-4">
          <img
            src={imageLink || "/placeholder.svg"}
            alt={name || "Specialist doctor"}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          {category && (
            <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-[#243B42] shadow-xs">
              {category}
            </span>
          )}
          {gender && gender !== "all" && (
            <span className="absolute top-3 right-3 rounded-full bg-[#243B42]/80 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-medium text-white">
              {gender}
            </span>
          )}
        </div>

        {/* Doctor Details */}
        <div className="px-1 space-y-1.5">
          <h2 className="text-lg font-semibold text-[#0D0D0D] line-clamp-1 group-hover:text-[#243B42] transition-colors">
            {name}
          </h2>
          <p className="text-xs font-medium text-[#3E859B] line-clamp-1">
            {degree || "Board-Certified Specialist"}
          </p>

          <div className="pt-2 space-y-1 text-xs text-[#5C6B70]">
            {hospital && (
              <p className="flex items-center gap-1.5 line-clamp-1">
                <Building2 className="w-3.5 h-3.5 shrink-0 text-[#5C6B70]" />
                <span className="truncate">{hospital}</span>
              </p>
            )}
            {location && (
              <p className="flex items-center gap-1.5 line-clamp-1">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-[#5C6B70]" />
                <span className="truncate">{location}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Action Link */}
      <div className="pt-4 mt-4 border-t border-[#F0F4F5]">
        <Link
          href={`/alldoctor/${_id}`}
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

export default DoctorCard;
