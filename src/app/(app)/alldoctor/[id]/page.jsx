import { createDBConn } from "@/lib/createDBConn";
import Doctor from "@/schemas/doctorSchema";
import {
  ArrowLeft,
  Building2,
  CalendarCheck2,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";
import AppointmentForm from "./components/Appointment-from";

export const metadata = {
  title: "Book Appointment — VitaCare Hub",
  description: "Schedule your consultation with a verified specialist on VitaCare Hub.",
};

const DoctorAppointmentPage = async ({ params }) => {
  const { id } = await params;

  let doctor = null;
  try {
    await createDBConn();
    const doc = await Doctor.findById(id).lean();
    if (doc) {
      doctor = {
        id: doc._id.toString(),
        name: doc.name || "",
        category: doc.category || "",
        degree: doc.degree || "",
        hospital: doc.hospital || "",
        location: doc.location || "",
        gender: doc.gender || "",
        imageLink: doc.imageLink || "",
      };
    }
  } catch (err) {
    console.error("Failed to fetch doctor profile:", err);
  }

  return (
    <div className="bg-white min-h-screen">
      {/* MedSphere Header */}
      <section
        className="w-full border-b border-[#E6ECEE]"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #EEF6F9 58%, #CFE4EC 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <Link
            href="/alldoctor"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#243B42] hover:underline mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Specialists
          </Link>
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.1]">
            Schedule Your{" "}
            <span className="font-editorial text-[#243B42] text-[1.12em]">
              Consultation
            </span>
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] text-[#4A5A60] max-w-xl">
            Confirm your preferred date, time slot, and symptoms below.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Real Selected Doctor Profile Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] p-6 space-y-5">
              {doctor ? (
                <>
                  <div className="relative rounded-[20px] overflow-hidden bg-[#EAF3F6] aspect-[4/3.6]">
                    <img
                      src={doctor.imageLink || "/placeholder.svg"}
                      alt={doctor.name}
                      className="h-full w-full object-cover object-top"
                    />
                    {doctor.category && (
                      <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#243B42]">
                        {doctor.category}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#243B42] bg-[#EAF3F6] px-2.5 py-0.5 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified Specialist
                    </div>
                    <h2 className="text-2xl font-semibold text-[#0D0D0D]">
                      {doctor.name}
                    </h2>
                    <p className="text-sm font-medium text-[#3E859B]">
                      {doctor.degree}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-[#E6ECEE] text-sm text-[#4A5A60]">
                    {doctor.hospital && (
                      <div className="flex items-center gap-2.5">
                        <Building2 className="w-4 h-4 text-[#243B42] shrink-0" />
                        <span>{doctor.hospital}</span>
                      </div>
                    )}
                    {doctor.location && (
                      <div className="flex items-center gap-2.5">
                        <MapPin className="w-4 h-4 text-[#243B42] shrink-0" />
                        <span>{doctor.location}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2.5">
                      <CalendarCheck2 className="w-4 h-4 text-[#243B42] shrink-0" />
                      <span>Instant online booking confirmation</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-6 space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF3F6] text-[#243B42]">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <h2 className="text-lg font-semibold text-[#0D0D0D]">
                    VitaCare Specialist Booking
                  </h2>
                  <p className="text-xs text-[#5C6B70]">
                    Select your preferred department and specialist in the form
                    to schedule your visit.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Appointment Form Card */}
          <div className="lg:col-span-8">
            <div className="rounded-[24px] bg-white border border-[#E6ECEE] p-6 sm:p-8 shadow-[0_8px_30px_rgba(36,59,66,0.04)]">
              <AppointmentForm id={id} doctor={doctor} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorAppointmentPage;
