import VitaCareLogo from "@/components/Logo/VitaCareLogo";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import RegisterForm from "./components/RegisterForm";

export const metadata = {
  title: "Create Account — VitaCare Hub",
  description:
    "Join VitaCare Hub for effortless doctor booking, 24/7 ambulance dispatch, and AI health guidance.",
};

const RegisterPage = () => {
  const benefits = [
    "Instant online appointment booking with top doctors",
    "Direct 24/7 ambulance dispatch & live blood requests",
    "Personal dashboard to track all your healthcare bookings",
  ];

  return (
    <div
      className="min-h-[84vh] flex items-center justify-center px-4 py-12"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #EEF6F9 52%, #CFE4EC 100%)",
      }}
    >
      <div className="w-full max-w-4xl bg-white border border-[#E6ECEE] rounded-[28px] shadow-[0_20px_50px_rgba(36,59,66,0.10)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex items-center justify-center">
          <div className="w-full max-w-md">
            <RegisterForm />
          </div>
        </div>

        {/* Right MedSphere Brand Panel */}
        <div className="hidden lg:flex lg:col-span-5 bg-[#243B42] text-white p-10 flex-col justify-between">
          <div>
            <VitaCareLogo variant="dark" />
            <h1 className="text-3xl font-semibold mt-8 leading-[1.15] tracking-[-0.02em]">
              Join VitaCare for{" "}
              <span className="font-editorial text-[#C5DEE6] text-[1.12em]">
                smarter care
              </span>
            </h1>
            <p className="text-white/70 text-sm mt-3 leading-relaxed">
              Create your free patient account in seconds and connect with
              verified specialists nationwide.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-white/12">
            {benefits.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-sm text-white/85"
              >
                <CheckCircle2 className="w-4 h-4 text-[#C5DEE6] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
            <div className="flex items-center gap-2 text-xs text-[#C5DEE6]/80 pt-3">
              <ShieldCheck className="w-4 h-4" />
              Free forever for patients
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
