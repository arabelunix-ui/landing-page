"use client";

import React, { useState, useEffect } from "react";
import { WorkflowStep } from "../types";

export default function AutonomousWorkflows() {
  const steps: WorkflowStep[] = [
    {
      id: "checkin",
      number: "01",
      title: "Check-In & Gate Automation",
      subtitle: "Zero-stop kiosk check-in & OCR",
      description: "Automated license plate recognition (ALPR), USDOT scanning, and AI kiosk check-in verify carrier documentation instantly without guard intervention.",
      statusText: "AVG GATE TURN: <28 SECONDS",
      metrics: [
        { label: "Gate Queue Reduction", value: "92%" },
        { label: "OCR Read Accuracy", value: "99.8%" },
      ],
    },
    {
      id: "inspection",
      number: "02",
      title: "Automated AI Vision Inspection",
      subtitle: "360° trailer condition analysis",
      description: "High-speed camera gantries inspect trailers entering the yard at 15 MPH, automatically logging body damage, tire tread wear, and security seal integrity.",
      statusText: "STATUS: 360° SCAN COMPLETE",
      metrics: [
        { label: "Damage Detection Rate", value: "99.4%" },
        { label: "Manual Inspection Saved", value: "100%" },
      ],
    },
    {
      id: "orchestration",
      number: "03",
      title: "Agentic Yard Orchestration",
      subtitle: "Predictive slot & dock routing",
      description: "AI agents calculate optimal parking slots and dock scheduling based on real-time warehouse door readiness, perishable priority, and driver hours.",
      statusText: "ENGINE: DYNAMIC SLOT ASSIGNMENT",
      metrics: [
        { label: "Yard Capacity Gain", value: "+32%" },
        { label: "Idle Wait Reduction", value: "65%" },
      ],
    },
    {
      id: "spotting",
      number: "04",
      title: "Autonomous Hostler Spotting",
      subtitle: "Precision trailer spotting",
      description: "Self-driving or AI-directed hostlers receive direct telemetry commands to move trailers from staging lanes to warehouse doors with zero lag.",
      statusText: "TELEMETRY: HOSTLER 04 DISPATCHED",
      metrics: [
        { label: "Moves Per Hour", value: "+45%" },
        { label: "Fuel & Emissions Cut", value: "28%" },
      ],
    },
    {
      id: "docking",
      number: "05",
      title: "Synchronized Dock Operations",
      subtitle: "Real-time door status sensors",
      description: "IoT door locks, light curtains, and dock leveler sensors synchronize loading/unloading progress directly with carrier dispatch systems.",
      statusText: "DOOR 12: UNLOADING IN PROGRESS",
      metrics: [
        { label: "Turnaround Time", value: "-40 min" },
        { label: "Detention Fees Cut", value: "85%" },
      ],
    },
    {
      id: "departure",
      number: "06",
      title: "Automated Checkout & Manifest",
      subtitle: "Digital gate exit release",
      description: "Seamless electronic bill of lading (eBOL) sign-off and instant gate barrier release send verified departure notifications directly to customers.",
      statusText: "EXIT VERIFIED // MANIFEST LOGGED",
      metrics: [
        { label: "Exit Gate Processing", value: "Instant" },
        { label: "Audit Accuracy", value: "100%" },
      ],
    },
  ];

  const [activeTab, setActiveTab] = useState<number>(0);

  // Auto cycle tabs every 6 seconds unless user clicked
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % steps.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [steps.length]);

  const current = steps[activeTab];

  return (
    <section id="system" className="py-28 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1F2925] bg-[#111614] text-xs font-mono text-[#D4FF00] mb-4">
            <span>OPERATIONAL WORKFLOWS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0F2F0] max-w-2xl">
            Autonomous, agentic AI-driven workflows from gate to dock.
          </h2>
        </div>
        <div className="text-sm font-mono text-[#8F9E98] max-w-xs">
          Select any operational phase below to view live agentic orchestration metrics.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Step Buttons Column */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {steps.map((step, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={step.id}
                onClick={() => setActiveTab(idx)}
                className={`text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                  isActive
                    ? "bg-[#111614] border-[#D4FF00] shadow-[0_0_20px_rgba(212,255,0,0.08)]"
                    : "bg-[#0A0D0C] border-[#1F2925] hover:border-[#8F9E98]/50 hover:bg-[#111614]/40"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`font-mono text-sm px-2.5 py-1 rounded-lg ${
                      isActive ? "bg-[#D4FF00] text-[#0A0D0C] font-bold" : "bg-[#1A211E] text-[#8F9E98]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <div>
                    <div className={`font-medium text-base ${isActive ? "text-[#F0F2F0]" : "text-[#8F9E98] group-hover:text-[#F0F2F0]"}`}>
                      {step.title}
                    </div>
                    <div className="text-xs text-[#8F9E98]/80 mt-0.5">{step.subtitle}</div>
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${isActive ? "bg-[#D4FF00] animate-pulse" : "bg-transparent"}`} />
              </button>
            );
          })}
        </div>

        {/* Display Panel Column */}
        <div className="lg:col-span-7 bg-[#111614] border border-[#1F2925] rounded-3xl p-8 sm:p-12 relative overflow-hidden min-h-[460px] flex flex-col justify-between">
          {/* Top Status Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#1F2925]">
            <div className="flex items-center gap-3">
              <span className="text-2xl font-mono text-[#D4FF00] font-bold">{current.number}</span>
              <h3 className="text-2xl sm:text-3xl font-light text-[#F0F2F0]">{current.title}</h3>
            </div>
            <div className="px-3 py-1 rounded-md bg-[#0A0D0C] border border-[#1F2925] font-mono text-xs text-[#D4FF00]">
              {current.statusText}
            </div>
          </div>

          {/* Body Description */}
          <div className="py-8 my-auto">
            <p className="text-lg sm:text-xl text-[#8F9E98] leading-relaxed max-w-2xl">
              {current.description}
            </p>
          </div>

          {/* Bottom Metrics Cards */}
          <div className="grid grid-cols-2 gap-4 pt-8 border-t border-[#1F2925]">
            {current.metrics?.map((metric, i) => (
              <div key={i} className="bg-[#0A0D0C] p-5 rounded-2xl border border-[#1F2925]">
                <div className="text-2xl sm:text-3xl font-mono font-bold text-[#D4FF00]">
                  {metric.value}
                </div>
                <div className="text-xs font-mono text-[#8F9E98] uppercase tracking-wider mt-1">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Corner graphic accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4FF00]/5 rounded-bl-full pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
