"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3 bg-white rounded-xl", className)}
      classNames={{
        months: "flex flex-col sm:flex-row gap-4",
        month: "flex flex-col gap-3",
        month_caption: "flex justify-center items-center relative h-9",
        caption_label: "text-sm font-semibold text-slate-900",
        nav: "flex items-center justify-between absolute inset-x-1 top-1",
        button_previous:
          "h-7 w-7 inline-flex items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer",
        button_next:
          "h-7 w-7 inline-flex items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer",
        month_grid: "w-full border-collapse",
        weekdays: "grid grid-cols-7 mb-1",
        weekday:
          "text-slate-500 font-medium text-xs text-center w-9 h-8 flex items-center justify-center",
        week: "grid grid-cols-7 mt-1",
        day: "h-9 w-9 p-0 text-center text-sm flex items-center justify-center rounded-md",
        day_button:
          "h-9 w-9 p-0 font-normal rounded-md inline-flex items-center justify-center text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer",
        selected:
          "bg-teal-700 text-white hover:bg-teal-800 hover:text-white rounded-md [&>button]:bg-teal-700 [&>button]:text-white [&>button]:hover:bg-teal-800",
        today:
          "bg-slate-100 text-slate-900 font-semibold rounded-md",
        outside: "text-slate-300 opacity-60",
        disabled:
          "text-slate-300 opacity-40 [&>button]:cursor-not-allowed [&>button]:hover:bg-transparent",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          ),
      }}
      {...props}
    />
  );
}

export { Calendar };
