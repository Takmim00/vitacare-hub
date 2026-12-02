import VitaCareLogo from "@/components/Logo/VitaCareLogo";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import LoginForm from "./components/LoginForm";

const Page = () => {
  const highlights = [
    "Book verified specialists in under 2 minutes",
    "Track appointments & ambulance dispatches live",
    "24/7 AI health assistant & community blood network",
  ];

  return (
    <div className="min-h-[82vh] bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand Panel */}
        <div className="hidden lg:flex lg:col-span-5 bg-slate-900 text-white p-10 flex-col justify-between">
          <div>
            <VitaCareLogo variant="dark" />
            <h1 className="text-2xl font-bold mt-8 leading-snug">
              Welcome back to your personal healthcare hub
            </h1>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              Sign in to manage consultations, emergency services, and patient records securely.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-slate-800">
            {highlights.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
            <div className="flex items-center gap-2 text-xs text-slate-500 pt-3">
              <ShieldCheck className="w-4 h-4 text-teal-500" />
              Encrypted & private patient access
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex items-center justify-center">
          <div className="w-full max-w-md">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
