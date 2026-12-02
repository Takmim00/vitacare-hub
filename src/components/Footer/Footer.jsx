"use client";

import VitaCareLogo from "@/components/Logo/VitaCareLogo";
import {
  ArrowUpRight,
  Clock,
  Heart,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Find Doctors", href: "/alldoctor" },
    { name: "Ambulance Service", href: "/ambulance" },
    { name: "Blood Requests", href: "/all-blood-post" },
    { name: "Ask-Med AI", href: "/ask-med" },
    { name: "About VitaCare", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  const specialties = [
    "Cardiology",
    "Neurology",
    "Pediatrics",
    "Orthopedics",
    "Dermatology",
    "Internal Medicine",
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      toast.success("Subscribed to VitaCare Hub health updates!");
    }
  };

  return (
    <footer className="bg-[#243B42] text-white/80">
      {/* Editorial CTA Band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="inline-block text-xs tracking-wide text-[#C5DEE6] mb-2">
              (24/7 Compassionate Care)
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white leading-tight">
              Ready to meet the{" "}
              <span className="font-editorial text-[#C5DEE6] text-[1.12em]">
                right specialist?
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/alldoctor"
              className="group inline-flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 rounded-full bg-white text-[#243B42] hover:bg-[#C5DEE6] text-sm font-medium transition-colors"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#243B42] text-white transition-transform duration-200 group-hover:rotate-45">
                <ArrowUpRight className="w-4 h-4" />
              </span>
              <span>Find a Doctor</span>
            </Link>
            <Link
              href="/ambulance"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-sm font-medium transition-colors"
            >
              Emergency Ambulance
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="VitaCare Hub">
              <VitaCareLogo variant="dark" />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              VitaCare Hub connects patients with board-certified specialists,
              24/7 ambulance dispatch, community blood donors, and AI-guided
              health insights — all in one calm, trusted platform.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#C5DEE6]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Verified Specialists
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                24/7 Virtual & Emergency Care
              </span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C5DEE6]">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C5DEE6]">
              Specialties
            </h3>
            <ul className="space-y-2.5 text-sm">
              {specialties.map((spec) => (
                <li key={spec}>
                  <Link
                    href={`/alldoctor?specialty=${encodeURIComponent(spec)}`}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {spec}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C5DEE6]">
              Stay Connected
            </h3>
            <div className="space-y-2.5 text-sm text-white/75">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C5DEE6] shrink-0" />
                <span>+880 1877-726620 (24/7 Helpline)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C5DEE6] shrink-0" />
                <span>contact@vitacarehub.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#C5DEE6] shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>

            <div className="pt-1">
              {subscribed ? (
                <div className="rounded-2xl bg-white/10 border border-white/15 text-[#C5DEE6] px-4 py-3 text-sm">
                  You&apos;re subscribed to VitaCare Hub health insights.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 rounded-full bg-white/10 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#C5DEE6]"
                    required
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#C5DEE6] text-[#243B42] hover:bg-white transition-colors shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>© {currentYear} VitaCare Hub. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Crafted with{" "}
            <Heart className="w-3.5 h-3.5 text-[#C5DEE6] fill-[#C5DEE6]" /> for
            smarter healthcare
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
