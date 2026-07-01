"use client";

import React from "react";
import { BenefitItem } from "../types";

export default function BenefitsGrid() {
  const benefits: BenefitItem[] = [
    {
      number: "01",
      title: "A single solution for maximum, automated throughput",
      description:
        "Replace fragmented point solutions with an all-in-one AI operating platform. Turn manual gate logs, radio chatter, and paper yard sheets into continuous digital velocity.",
      highlight: "+50% Gate Throughput Speed",
    },
    {
      number: "02",
      title: "Real-time 360° asset visibility and zero blind spots",
      description:
        "Know exact GPS coordinates, bay status, trailer health, and seal verification for every asset on property. Eliminate physical yard checks and lost chassis forever.",
      highlight: "99.9% Automated Audit Accuracy",
    },
    {
      number: "03",
      title: "Predictive labor dispatch & detention fee elimination",
      description:
        "AI algorithms orchestrate hostler moves dynamically based on carrier ETAs and warehouse door availability, preventing driver detention penalties before they accrue.",
      highlight: "85% Reduction in Detention Costs",
    },
  ];

  return (
    <section id="resources" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1F2925] bg-[#111614] text-xs font-mono text-[#D4FF00] mb-4">
          <span>MEASURABLE IMPACT</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-light text-[#F0F2F0] max-w-2xl">
          Revolutionary economics built for modern logistics.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {benefits.map((b) => (
          <div
            key={b.number}
            className="group bg-[#111614] border border-[#1F2925] rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:border-[#D4FF00] transition-all duration-300 relative overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(212,255,0,0.06)]"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-mono px-3 py-1 rounded-full bg-[#0A0D0C] border border-[#1F2925] text-[#D4FF00]">
                  BENEFIT {b.number}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#1F2925] group-hover:bg-[#D4FF00] transition-colors" />
              </div>
              <h3 className="text-2xl font-normal text-[#F0F2F0] mb-4 leading-snug group-hover:text-[#D4FF00] transition-colors">
                {b.title}
              </h3>
              <p className="text-[#8F9E98] leading-relaxed text-base">
                {b.description}
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#1F2925]/80 flex items-center justify-between">
              <span className="text-xs font-mono text-[#D4FF00] font-bold tracking-wider">
                {b.highlight}
              </span>
              <span className="text-xs font-mono text-[#8F9E98] group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </div>

            {/* Subtle glow on hover */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#D4FF00]/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
}
