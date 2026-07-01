"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function HowItWorks() {
  const categories = [
    {
      id: "hardware",
      label: "01 // Hardware & Edge AI",
      title: "Industrial-grade sensor arrays built for severe weather & continuous high-speed capture.",
      description: "Terminal installs military-grade optical gantries, thermal cameras, and ALPR optical units directly onto existing gate infrastructure and light poles. Processing happens locally at 60 FPS via ruggedized edge inference boxes.",
      specs: ["All-weather IP68 housings", "Sub-millisecond optical trigger", "On-premise edge processing nodes", "Solar & PoE powered options"],
      imgSrc: "/images/content/lights-out-yard.png",
    },
    {
      id: "software",
      label: "02 // Computer Vision Models",
      title: "Pre-trained logistics neural networks detecting 40+ trailer anomalies in real time.",
      description: "Our proprietary AI models parse dirty license plates, faded container numbers, broken security seals, and open doors instantly. Continuous learning pipelines adapt to unique carrier livery and yard lighting.",
      specs: ["99.8% ALPR accuracy in rain/snow", "Automated seal integrity check", "Real-time hazardous placard ID", "Trailer body damage classifier"],
      imgSrc: "/images/content/resources.png",
    },
    {
      id: "platform",
      label: "03 // Cloud Orchestration",
      title: "Live digital twin platform connecting dispatchers, drivers, and autonomous equipment.",
      description: "The Yard Operating System (YOS™) maintains a 3D real-time digital twin of your yard. Automated dispatch engines route hostlers and send SMS gate instructions to visiting carrier drivers without human intervention.",
      specs: ["Sub-second digital twin updates", "Automated SMS/Kiosk driver routing", "Bi-directional WMS/TMS integrations", "Predictive detention alerts"],
      imgSrc: "/images/content/screenshot-2026-03-03-at-11-05-56-am.png",
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const current = categories[activeIdx];

  return (
    <section id="how-it-works" className="py-28 px-6 max-w-7xl mx-auto border-t border-[#1F2925]">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1F2925] bg-[#111614] text-xs font-mono text-[#D4FF00] mb-4">
          <span>TECHNICAL DEEP DIVE</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-light text-[#F0F2F0] leading-tight">
          Revolutionary technology that transforms your yard from gate to dock. Take a closer look.
        </h2>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
        {categories.map((cat, idx) => (
          <button
            key={cat.id}
            onClick={() => setActiveIdx(idx)}
            className={`px-6 py-3 rounded-full font-mono text-xs transition-all duration-200 border ${
              activeIdx === idx
                ? "bg-[#D4FF00] text-[#0A0D0C] border-[#D4FF00] font-bold shadow-[0_0_20px_rgba(212,255,0,0.2)]"
                : "bg-[#111614] text-[#8F9E98] border-[#1F2925] hover:border-[#8F9E98] hover:text-[#F0F2F0]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Content Display Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-[#111614] border border-[#1F2925] rounded-3xl p-8 sm:p-12 items-center">
        {/* Left Info */}
        <div className="lg:col-span-6 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-light text-[#F0F2F0] leading-snug">
            {current.title}
          </h3>
          <p className="text-[#8F9E98] text-base sm:text-lg leading-relaxed">
            {current.description}
          </p>

          <div className="pt-6 border-t border-[#1F2925] space-y-3">
            <div className="text-xs font-mono text-[#D4FF00] uppercase tracking-wider mb-3">
              Core Technical Specifications
            </div>
            {current.specs.map((spec, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-[#F0F2F0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF00]" />
                <span>{spec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Preview Image */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#1F2925] bg-[#0A0D0C] shadow-2xl">
            <Image
              src={current.imgSrc}
              alt={current.title}
              fill
              className="object-cover transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
