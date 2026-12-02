"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setShowModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSubmitted(false);
    setEmail("");
  };

  const benefits = [
    "Weekly doctor-reviewed health tips",
    "Priority updates on new specialists",
    "No spam — unsubscribe anytime",
    "Community blood drive alerts",
  ];

  return (
    <>
      <section className="bg-white py-14 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Content */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-800 border border-teal-200/80 px-3 py-1 rounded-full text-xs font-semibold">
                  <Mail className="w-3.5 h-3.5 text-teal-700" />
                  Health & Wellness Digest
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                  Stay informed with VitaCare Hub
                </h2>
                <p className="text-slate-600 text-sm md:text-base max-w-xl leading-relaxed">
                  Get trusted medical articles, seasonal wellness guides, and platform updates delivered directly to your inbox.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {benefits.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Form */}
              <div className="lg:col-span-5">
                <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <label htmlFor="newsletter-email" className="block text-sm font-medium text-slate-700">
                    Email address
                  </label>
                  <Input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 rounded-lg border-slate-200 focus:border-teal-600"
                    required
                  />
                  <Button
                    type="submit"
                    className="w-full h-11 bg-teal-700 hover:bg-teal-800 text-white font-medium rounded-lg cursor-pointer"
                  >
                    {submitted ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Subscribed
                      </>
                    ) : (
                      <>
                        Subscribe Now
                        <Send className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-slate-500 text-center">
                    Trusted by 10,000+ patients across Bangladesh.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-md rounded-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl text-slate-900">
              <CheckCircle2 className="h-5 w-5 text-teal-700" />
              Subscription Confirmed
            </DialogTitle>
            <DialogDescription className="text-slate-600 pt-1">
              You&apos;re subscribed to the VitaCare Hub newsletter.
            </DialogDescription>
          </DialogHeader>
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg my-2 text-center">
            <p className="text-sm text-slate-700">
              Updates will be sent to <span className="font-semibold text-slate-900">{email}</span>
            </p>
          </div>
          <DialogFooter>
            <Button
              onClick={handleCloseModal}
              className="bg-teal-700 hover:bg-teal-800 text-white w-full sm:w-auto"
            >
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
