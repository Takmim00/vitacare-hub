"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Message received! Our care team will reach out shortly.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const contactItems = [
    {
      icon: Phone,
      title: "24/7 Helpline",
      value: "+880 1877-726620",
      sub: "Emergency dispatch: 999",
    },
    {
      icon: Mail,
      title: "Email Support",
      value: "contact@vitacarehub.com",
      sub: "Replies within 2 business hours",
    },
    {
      icon: MapPin,
      title: "Head Office",
      value: "Dhaka, Bangladesh",
      sub: "Partner hospitals nationwide",
    },
    {
      icon: Clock,
      title: "Support Hours",
      value: "Open 24/7",
      sub: "Online booking & ambulance desk",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section
        className="w-full border-b border-[#E6ECEE]"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #EEF6F9 58%, #CFE4EC 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <span className="inline-block text-xs font-medium text-[#5C6B70] mb-2">
            (Get in Touch)
          </span>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.08]">
            We&apos;re here to{" "}
            <span className="font-editorial text-[#243B42] text-[1.12em]">
              help you
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-[15.5px] text-[#4A5A60] max-w-xl mx-auto">
            Have a question about booking a specialist, partnering as a clinic,
            or requesting urgent support? Reach out anytime.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[22px] bg-[#FAFAFA] border border-[#E6ECEE] p-6 space-y-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3F6] text-[#243B42]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#5C6B70]">
                    {item.title}
                  </p>
                  <p className="text-base font-semibold text-[#0D0D0D] mt-0.5">
                    {item.value}
                  </p>
                  <p className="text-xs text-[#5C6B70] mt-1">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Form + Emergency Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-[28px] bg-white border border-[#E6ECEE] p-6 sm:p-8 shadow-[0_8px_30px_rgba(36,59,66,0.04)]">
            <h2 className="text-2xl font-semibold text-[#0D0D0D] mb-1">
              Send Us a Message
            </h2>
            <p className="text-sm text-[#5C6B70] mb-6">
              Fill out the form below and our patient coordination team will
              respond promptly.
            </p>

            {submitted && (
              <div className="mb-6 rounded-2xl bg-[#EEF6F9] border border-[#C5DEE6] p-4 text-sm text-[#243B42] font-medium">
                Thank you for contacting VitaCare Hub! Your inquiry has been
                logged.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="contactName">Full Name *</Label>
                  <Input
                    id="contactName"
                    placeholder="Your full name"
                    className="h-11 rounded-xl"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contactEmail">Email Address *</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    placeholder="you@example.com"
                    className="h-11 rounded-xl"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="contactPhone">Phone Number</Label>
                  <Input
                    id="contactPhone"
                    placeholder="+880 1XXX-XXXXXX"
                    className="h-11 rounded-xl"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contactSubject">Subject *</Label>
                  <Input
                    id="contactSubject"
                    placeholder="Appointment, Ambulance, Partnership..."
                    className="h-11 rounded-xl"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contactMessage">Message *</Label>
                <Textarea
                  id="contactMessage"
                  placeholder="How can we assist you?"
                  rows={5}
                  className="rounded-xl"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full text-white text-sm font-medium shadow-[0_8px_20px_rgba(36,59,66,0.2)]"
                style={{
                  background:
                    "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
                }}
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[28px] bg-[#243B42] text-white p-7 sm:p-8 space-y-4">
              <span className="text-xs text-[#C5DEE6]">(Urgent Care)</span>
              <h3 className="text-2xl font-semibold leading-snug">
                Need an ambulance or blood donor right now?
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                For medical emergencies, please dial 999 immediately or book a
                verified ICU/AC ambulance directly from our fleet page.
              </p>
              <a
                href="tel:999"
                className="inline-flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 rounded-full bg-white text-[#243B42] hover:bg-[#C5DEE6] text-sm font-medium transition-colors"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#243B42] text-white">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
                <span>Call 999 Emergency</span>
              </a>
            </div>

            <div className="rounded-[24px] bg-[#FAFAFA] border border-[#E6ECEE] p-6 space-y-2">
              <h4 className="text-base font-semibold text-[#0D0D0D]">
                For Clinics & Specialists
              </h4>
              <p className="text-sm text-[#5C6B70] leading-relaxed">
                Want to join VitaCare Hub as a verified specialist or register
                your ambulance fleet? Email us at{" "}
                <strong className="text-[#243B42]">
                  contact@vitacarehub.com
                </strong>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
