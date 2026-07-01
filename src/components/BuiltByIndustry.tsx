"use client";

import React from "react";
import Image from "next/image";

export default function BuiltByIndustry() {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto border-t border-[#1F2925]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column Quote */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1F2925] bg-[#111614] text-xs font-mono text-[#D4FF00]">
            <span>LEADERSHIP & STANDARDS</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-light text-[#F0F2F0] leading-tight">
            Built by logistics leaders who want a new industry standard in the yard.
          </h2>

          <blockquote className="border-l-2 border-[#D4FF00] pl-6 py-2 my-6 text-xl text-[#F0F2F0] italic font-light">
            &ldquo;We founded Terminal because the supply chain yard was the last analog frontier. By combining autonomous edge AI with agentic workflows, we turn physical facilities into connected, self-optimizing hubs.&rdquo;
          </blockquote>

          <div className="flex items-center gap-4 pt-4">
            <div className="w-12 h-12 rounded-full bg-[#111614] border border-[#1F2925] flex items-center justify-center font-mono text-[#D4FF00] font-bold">
              TI
            </div>
            <div>
              <div className="text-sm font-semibold text-[#F0F2F0]">Terminal Engineering & Operations</div>
              <div className="text-xs text-[#8F9E98]">Backed by world-class logistics & AI pioneers</div>
            </div>
          </div>
        </div>

        {/* Right Column Image Feature */}
        <div className="lg:col-span-6">
          <div className="relative rounded-3xl border border-[#1F2925] bg-[#111614] overflow-hidden aspect-[16/10] shadow-2xl group">
            <Image
              src="/images/content/lights-out-eyes-open.png"
              alt="Terminal Yard Operations Center"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D0C] via-transparent to-transparent opacity-80" />
            
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs font-mono text-[#F0F2F0]">
              <span className="bg-[#0A0D0C]/80 px-3 py-1.5 rounded border border-[#1F2925]">
                LIGHTS OUT YARD OPERATIONS
              </span>
              <span className="text-[#D4FF00]">// ZERO OPERATOR INTERVENTION</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
