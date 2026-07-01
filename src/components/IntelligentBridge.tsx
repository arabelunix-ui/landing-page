"use client";

import React from "react";
import Image from "next/image";

export default function IntelligentBridge() {
  return (
    <section className="py-32 px-6 bg-[#0A0D0C] relative overflow-hidden">
      {/* Background cyber grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1F2925_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1F2925] bg-[#111614] text-xs font-mono text-[#D4FF00]">
              <span>MISSION STATEMENT</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0F2F0] leading-[1.15]">
              Imagine the yard as an <span className="text-[#D4FF00] font-normal">intelligent bridge</span> seamlessly connecting highway to warehouse.
            </h2>

            <p className="text-[#8F9E98] text-lg leading-relaxed">
              For decades, the logistics yard has remained a manual black box—plagued by blind spots, driver bottlenecks, and lost assets. Terminal transforms physical infrastructure into self-driving ecosystems where AI vision sensors and predictive agents orchestrate flow with mathematical precision.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-6 border-t border-[#1F2925]">
              <div>
                <div className="text-sm font-mono text-[#F0F2F0] uppercase">Gate Entry</div>
                <div className="text-xs text-[#8F9E98] mt-1">Autonomous OCR check-in</div>
              </div>
              <div className="hidden sm:block w-px bg-[#1F2925]" />
              <div>
                <div className="text-sm font-mono text-[#F0F2F0] uppercase">Spot Assignment</div>
                <div className="text-xs text-[#8F9E98] mt-1">AI priority routing</div>
              </div>
              <div className="hidden sm:block w-px bg-[#1F2925]" />
              <div>
                <div className="text-sm font-mono text-[#F0F2F0] uppercase">Dock Sync</div>
                <div className="text-xs text-[#8F9E98] mt-1">Zero idle wait time</div>
              </div>
            </div>
          </div>

          {/* Right Visual Graphic */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl border border-[#1F2925] bg-[#111614] p-3 shadow-2xl overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#D4FF00]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative aspect-[16/11] rounded-xl overflow-hidden bg-[#0A0D0C]">
                <Image
                  src="/images/content/screenshot-2026-03-03-at-11-05-56-am.png"
                  alt="Intelligent Yard Operating Bridge Interface"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Overlay telemetry card */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#0A0D0C]/90 backdrop-blur-md border border-[#1F2925] rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#D4FF00] animate-pulse" />
                  <div>
                    <div className="text-xs font-mono text-[#F0F2F0]">BAY 14-B ACTIVE</div>
                    <div className="text-[10px] font-mono text-[#8F9E98]">Trailer ID: TRL-88492 // Status: SPOT VERIFIED</div>
                  </div>
                </div>
                <div className="text-xs font-mono text-[#D4FF00]">100% VISIBILITY</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
