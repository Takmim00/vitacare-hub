import ChatInput from "./components/chat-input";

export const metadata = {
  title: "Ask-Med AI Assistant — VitaCare Hub",
  description:
    "Get instant, structured AI health guidance and find the right medical specialist with VitaCare Hub's Ask-Med AI.",
};

export default function AskMedPage() {
  return (
    <div
      className="min-h-screen w-full"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #EEF6F9 35%, #CFE4EC 100%)",
      }}
    >
      {/* Editorial Header */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8 text-center">
        <span className="inline-block text-xs font-medium text-[#5C6B70] mb-2">
          (AI Health Assistant)
        </span>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.08]">
          Ask-Med{" "}
          <span className="font-editorial text-[#243B42] text-[1.12em]">
            AI Assistant
          </span>
        </h1>
        <p className="mt-3 text-sm sm:text-[15.5px] text-[#4A5A60] max-w-xl mx-auto">
          Ask general health questions, understand symptoms, and discover which
          specialist fits your needs — 24/7.
        </p>

        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {[
            "24/7 Available",
            "Evidence-Guided",
            "Confidential",
            "Instant Triage",
          ].map((badge) => (
            <span
              key={badge}
              className="rounded-full bg-white/90 border border-white px-3.5 py-1 text-xs font-medium text-[#243B42] shadow-xs"
            >
              {badge}
            </span>
          ))}
        </div>
      </section>

      {/* Chat Workspace */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <ChatInput />

        <p className="text-center text-xs text-[#354B52] max-w-2xl mx-auto mt-6 leading-relaxed">
          <strong className="text-[#0D0D0D]">Medical Disclaimer:</strong>{" "}
          Ask-Med AI provides general educational health information only and is
          not a substitute for professional medical diagnosis or treatment.
        </p>
      </div>
    </div>
  );
}
