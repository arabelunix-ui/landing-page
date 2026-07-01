"use client";

import React, { useState } from "react";

export default function ContactCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="bg-[#111614] border border-[#1F2925] rounded-3xl p-10 sm:p-16 max-w-5xl mx-auto text-center relative overflow-hidden shadow-2xl">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4FF00]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#0F241D]/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <div className="text-xs font-mono uppercase tracking-widest text-[#D4FF00]">
            same day, your way
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-light text-[#F0F2F0] leading-tight">
            Contact us and we will be in touch
          </h2>

          <p className="text-[#8F9E98] text-base sm:text-lg">
            Ready to turn your yard into an autonomous competitive advantage? Request an engineering assessment or live YOS platform walkthrough today.
          </p>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-[#0A0D0C] border border-[#D4FF00] text-[#D4FF00] font-mono text-sm animate-in fade-in duration-300">
              ✓ INQUIRY RECEIVED // OUR LOGISTICS TEAM WILL CONNECT WITHIN 2 HOURS.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 pt-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter work email address..."
                className="flex-1 bg-[#0A0D0C] border border-[#1F2925] rounded-full px-6 py-4 text-[#F0F2F0] placeholder:text-[#8F9E98]/60 focus:outline-none focus:border-[#D4FF00] transition-colors text-sm"
              />
              <button
                type="submit"
                className="px-8 py-4 rounded-full bg-[#D4FF00] text-[#0A0D0C] font-semibold text-sm hover:bg-[#bce600] transition-all shadow-[0_0_25px_rgba(212,255,0,0.2)] whitespace-nowrap"
              >
                Request Demo
              </button>
            </form>
          )}

          <div className="pt-4 flex items-center justify-center gap-6 text-xs font-mono text-[#8F9E98]">
            <span>✓ No credit card required</span>
            <span>•</span>
            <span>✓ 14-day deployment SLA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
