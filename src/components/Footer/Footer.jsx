"use client";

import VitaCareLogo from "@/components/Logo/VitaCareLogo";
import {
  ArrowRight,
  Clock,
  Heart,
  Mail,
  MapPin,
  Phone,
  Send,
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
    { name: "AI Health Assistant", href: "/ask-med" },
    { name: "About VitaCare Hub", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  const specialties = [
    "Cardiology",
    "Neurology",
    "Dermatology",
    "Pediatrics",
    "Orthopedics",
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
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80">
      {/* Top CTA Strip */}
      <div className="border-b border-slate-800/80 bg-gradient-to-r from-slate-900 via-sky-950/60 to-teal-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 mb-1">
              24/7 Compassionate Care
            </p>
            <h2 className="text-2xl font-bold text-white">
              Ready to book your next consultation?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/alldoctor"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#00BDE0] to-teal-500 hover:from-sky-500 hover:to-teal-600 text-white font-semibold text-sm shadow-lg shadow-sky-500/20 transition-all"
            >
              Book Appointment
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/ambulance"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-slate-700 hover:border-sky-500/60 hover:bg-slate-900 text-slate-100 font-semibold text-sm transition-all"
            >
              Emergency Ambulance
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="VitaCare Hub">
              <VitaCareLogo variant="dark" />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              VitaCare Hub connects patients with trusted specialists, 24/7
              ambulance dispatch, community blood donors, and AI-guided health
              support — all in one human-centered platform.
            </p>
            <div className="flex items-center gap-4 pt-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                Verified Doctors
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-sky-400" />
                24/7 Support
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-sky-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Specialties
            </h3>
            <ul className="space-y-2.5 text-sm">
              {specialties.map((spec) => (
                <li key={spec}>
                  <Link
                    href="/alldoctor"
                    className="text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    {spec}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Get in Touch
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>+880 1877-726620 (24/7 Helpline)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>contact@vitacarehub.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs font-medium text-slate-400 mb-2">
                Subscribe for health tips & updates
              </p>
              {subscribed ? (
                <div className="rounded-xl bg-teal-950/70 border border-teal-800/70 text-teal-300 px-4 py-2.5 text-sm">
                  Thank you for subscribing to VitaCare Hub!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                    required
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#00BDE0] to-teal-500 hover:from-sky-500 hover:to-teal-600 px-4 text-white transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {currentYear} VitaCare Hub. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Crafted with <Heart className="w-3.5 h-3.5 text-teal-400 fill-teal-400" /> by{" "}
            <span className="text-slate-300 font-semibold">VitaCare Hub</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
