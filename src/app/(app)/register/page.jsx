import VitaCareLogo from "@/components/Logo/VitaCareLogo";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import RegisterForm from "./components/RegisterForm";

const Page = () => {
  const benefits = [
    "Instant online appointment booking with top doctors",
    "Direct 24/7 ambulance dispatch & live blood requests",
    "Personal dashboard to track all your healthcare bookings",
  ];

  return (
    <div className="min-h-[82vh] bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex items-center justify-center">
          <div className="w-full max-w-md">
            <RegisterForm />
          </div>
        </div>

        {/* Right Brand Panel */}
        <div className="hidden lg:flex lg:col-span-5 bg-slate-900 text-white p-10 flex-col justify-between">
          <div>
            <VitaCareLogo variant="dark" />
            <h1 className="text-2xl font-bold mt-8 leading-snug">
              Join VitaCare Hub for smarter everyday care
            </h1>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              Create your free patient account in seconds and connect with trusted doctors across Bangladesh.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-slate-800">
            {benefits.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
            <div className="flex items-center gap-2 text-xs text-slate-500 pt-3">
              <ShieldCheck className="w-4 h-4 text-teal-500" />
              Free forever for patients
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
