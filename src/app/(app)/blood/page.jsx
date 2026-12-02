import AddBloodForm from "@/components/AddBloodForm/AddBloodForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Post Blood Request — VitaCare Hub",
  description:
    "Submit an urgent blood donation request on VitaCare Hub so nearby verified donors can respond quickly.",
};

const Blood = () => {
  return (
    <div className="min-h-screen bg-white">
      <section
        className="w-full border-b border-[#E6ECEE]"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #EEF6F9 58%, #CFE4EC 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <Link
            href="/all-blood-post"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#243B42] hover:underline mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Blood Requests
          </Link>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0D0D0D]">
            Post a{" "}
            <span className="font-editorial text-[#243B42] text-[1.12em]">
              Blood Request
            </span>
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] text-[#4A5A60]">
            Share patient and hospital details so nearby donors in the VitaCare
            community can respond quickly.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <AddBloodForm />
      </div>
    </div>
  );
};

export default Blood;
