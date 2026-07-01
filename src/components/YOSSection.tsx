"use client";

import React from "react";

export default function YOSSection() {
  return (
    <section className="py-32 px-6 bg-[#0A0D0C] relative overflow-hidden border-t border-[#1F2925]">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#0F241D]/50 blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1F2925] bg-[#111614] text-xs font-mono text-[#8F9E98]">
          <span>THE CORE ARCHITECTURE</span>
        </div>

        <h2 className="text-4xl sm:text-7xl lg:text-8xl font-extralight tracking-tighter text-[#F0F2F0] leading-none">
          That&apos;s the <br />
          <span className="font-normal bg-gradient-to-r from-[#D4FF00] via-[#F0F2F0] to-[#D4FF00] bg-clip-text text-transparent">
            Yard Operating System.
          </span>{" "}
          <span className="text-[#D4FF00] text-3xl sm:text-5xl align-top">YOS™</span>
        </h2>

        <p className="text-lg sm:text-2xl text-[#8F9E98] max-w-3xl mx-auto font-light leading-relaxed pt-4">
          A single system of intelligence orchestrating every asset, movement, and human decision across your entire enterprise logistics footprint.
        </p>

        <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
          <div className="p-6 rounded-2xl bg-[#111614] border border-[#1F2925]">
            <div className="text-xs font-mono text-[#D4FF00] mb-2">// 01 UNIFIED TELEMETRY</div>
            <div className="text-sm text-[#F0F2F0] font-medium">Single Pane of Glass</div>
            <div className="text-xs text-[#8F9E98] mt-1">Connect TMS, WMS, and physical yard cameras into one live map.</div>
          </div>
          <div className="p-6 rounded-2xl bg-[#111614] border border-[#1F2925]">
            <div className="text-xs font-mono text-[#D4FF00] mb-2">// 02 AGENTIC AI</div>
            <div className="text-sm text-[#F0F2F0] font-medium">Autonomous Decisions</div>
            <div className="text-xs text-[#8F9E98] mt-1">AI agents trigger hostler moves and alerts without waiting on dispatchers.</div>
          </div>
          <div className="p-6 rounded-2xl bg-[#111614] border border-[#1F2925]">
            <div className="text-xs font-mono text-[#D4FF00] mb-2">// 03 SCALABLE EDGE</div>
            <div className="text-sm text-[#F0F2F0] font-medium">Enterprise Grade</div>
            <div className="text-xs text-[#8F9E98] mt-1">Deployed across 50+ yards in under 14 days with zero hardware downtime.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
