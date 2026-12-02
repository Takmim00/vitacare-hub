"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How do I know which specialist is right for me?",
    answer:
      "Our matching system and Ask-Med AI evaluate your care goals and connect you with the ideal specialist:",
    highlights: [
      "Your key symptoms and health goals",
      "Specialists with verified clinical credentials",
      "Convenient appointment slots at top hospitals",
    ],
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=260&q=80",
  },
  {
    question: "What happens after I book my first appointment?",
    answer:
      "Your booking is saved directly to your VitaCare Hub dashboard where you can track confirmation status, specialist details, and scheduled visit time.",
  },
  {
    question: "How fast can I request an emergency ambulance?",
    answer:
      "Visit our Ambulance Service page to compare ICU, AC, and Non-AC units with clear pricing and submit a dispatch request with your pickup address in seconds.",
  },
  {
    question: "How does the Community Blood Bank work?",
    answer:
      "Post an urgent blood request with blood group, hospital, and urgency level, or browse active posts to volunteer as a verified donor.",
  },
  {
    question: "Are all doctors on VitaCare Hub verified?",
    answer:
      "Yes. Every listed doctor is reviewed and approved by our administration team, ensuring authentic degrees, specialty credentials, and hospital affiliations.",
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-3">
            <span className="inline-block text-xs font-medium text-[#5C6B70]">
              (FAQ)
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.1]">
              Smart Care Starts with
              <br />
              <span className="font-editorial text-[#0D0D0D] text-[1.12em]">
                Good Information
              </span>
            </h2>
          </div>

          {/* Right Column: Tinted Expanded Card + Clean Light Rows */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-[20px] transition-all duration-200 border ${
                    isOpen
                      ? "border-[#C5DEE6] shadow-[0_8px_24px_rgba(36,59,66,0.05)]"
                      : "bg-[#FAFAFA] border-[#E6ECEE] hover:border-[#C5DEE6]"
                  }`}
                  style={
                    isOpen
                      ? {
                          background:
                            "linear-gradient(135deg, #F4FAFC 0%, #E3F0F5 100%)",
                        }
                      : undefined
                  }
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-[15.5px] font-medium text-[#0D0D0D]">
                      <span className="text-[#5C6B70] mr-2 font-normal">
                        Q{idx + 1}:
                      </span>
                      {item.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-[#243B42] text-white"
                          : "bg-white text-[#243B42] border border-[#E6ECEE]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 flex flex-col sm:flex-row gap-5 items-start justify-between">
                      <div className="space-y-2.5 text-xs sm:text-[13.5px] text-[#354B52] leading-relaxed flex-1">
                        <p>{item.answer}</p>
                        {item.highlights && (
                          <ul className="space-y-1.5 pt-1">
                            {item.highlights.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-center gap-2 text-[#243B42] font-medium"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#243B42] shrink-0" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {item.image && (
                        <img
                          src={item.image}
                          alt="VitaCare clinician"
                          className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover object-top border-2 border-white shadow-sm shrink-0"
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
