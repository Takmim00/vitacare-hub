import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { Suspense } from "react";
import { Filter } from "./components/Filter";

export const metadata = {
  title: "Find Specialists — VitaCare Hub",
  description:
    "Browse verified specialist doctors by department, hospital, and gender, and book your appointment online on VitaCare Hub.",
};

const AllDoctorsPage = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* MedSphere Editorial Page Header */}
      <section
        className="w-full border-b border-[#E6ECEE]"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #EEF6F9 58%, #CFE4EC 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <span className="inline-block text-xs font-medium text-[#5C6B70] mb-2.5">
            (Our Specialists)
          </span>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.08]">
            Find the{" "}
            <span className="font-editorial text-[#243B42] text-[1.12em]">
              right specialist
            </span>{" "}
            for you
          </h1>
          <p className="mt-3 text-sm sm:text-[15.5px] text-[#4A5A60] max-w-xl mx-auto">
            Search verified board-certified doctors by name, medical specialty, or
            hospital and book your consultation effortlessly.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Suspense fallback={<LoadingSpinner label="Loading specialists..." />}>
          <Filter />
        </Suspense>
      </div>
    </div>
  );
};

export default AllDoctorsPage;
