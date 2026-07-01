"use client";

import React, { useEffect, useRef, useState } from "react";

export default function VideoScrollScrubber() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const targetTimeRef = useRef(0);
  const isLoadedRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      isLoadedRef.current = true;
    };

    if (video.readyState >= 1) {
      isLoadedRef.current = true;
    } else {
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
    }

    let animationFrameId: number;
    let currentSmoothTime = 0;

    const updateScrubber = () => {
      if (containerRef.current && video && isLoadedRef.current && video.duration) {
        const rect = containerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const totalScrollableDistance = rect.height - windowHeight;

        if (totalScrollableDistance > 0) {
          // Calculate scroll progress from 0.0 to 1.0 inside this section
          const scrolled = -rect.top;
          const clampedProgress = Math.max(0, Math.min(1, scrolled / totalScrollableDistance));
          setProgress(clampedProgress);

          targetTimeRef.current = clampedProgress * video.duration;

          // Smooth lerp (linear interpolation) for cinematic frame scrubbing
          currentSmoothTime += (targetTimeRef.current - currentSmoothTime) * 0.18;

          // Update video currentTime if change is noticeable
          if (Math.abs(currentSmoothTime - video.currentTime) > 0.015) {
            video.currentTime = currentSmoothTime;
          }
        }
      }
      animationFrameId = requestAnimationFrame(updateScrubber);
    };

    animationFrameId = requestAnimationFrame(updateScrubber);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (video) {
        video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[380vh] bg-[#0A0D0C] select-none"
    >
      {/* Sticky viewport container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center bg-black">
        {/* Scrubbing Video Element */}
        <video
          ref={videoRef}
          src="/images/scrollingvedio.mp4"
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover filter contrast-105 brightness-95"
        />

        {/* Cinematic Top & Bottom Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0D0C] via-transparent to-[#0A0D0C] pointer-events-none opacity-80" />
        <div className="absolute inset-0 bg-radial-vignette pointer-events-none opacity-40" />

        {/* HUD Telemetry Frame Tracker Overlay */}
        <div className="absolute top-8 left-8 right-8 z-20 flex items-center justify-between pointer-events-none border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4FF00] animate-pulse" />
            <span className="text-xs font-mono tracking-widest uppercase text-white/80">
              YOS™ LIVE FRAME ENGINE // SCROLL SCRUBBING
            </span>
          </div>
          <div className="text-xs font-mono text-[#D4FF00]">
            INDEX: {(progress * 100).toFixed(1)}%
          </div>
        </div>

        {/* Storytelling Floating Cards synced with Video Frame Progress */}
        <div className="absolute inset-0 z-20 flex items-center justify-center max-w-5xl mx-auto px-6 pointer-events-none">
          {/* Caption 1: Early Scroll Phase (0.05 - 0.32) */}
          <div
            className={`transition-all duration-500 transform ${
              progress >= 0.05 && progress < 0.32
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-8 scale-95"
            } absolute max-w-xl bg-black/70 backdrop-blur-md border border-white/15 p-8 rounded-2xl shadow-2xl text-left`}
          >
            <div className="text-xs font-mono text-[#D4FF00] uppercase tracking-widest mb-2">
              Phase 01 // Vision Capture
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
              Real-Time Frame Extraction
            </h3>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed">
              Every yard movement is captured at 60 FPS. As you scroll, our neural models extract telemetry data directly from optical feeds without human intervention.
            </p>
          </div>

          {/* Caption 2: Mid Scroll Phase (0.35 - 0.65) */}
          <div
            className={`transition-all duration-500 transform ${
              progress >= 0.35 && progress < 0.65
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-8 scale-95"
            } absolute max-w-xl bg-black/70 backdrop-blur-md border border-white/15 p-8 rounded-2xl shadow-2xl text-left`}
          >
            <div className="text-xs font-mono text-[#D4FF00] uppercase tracking-widest mb-2">
              Phase 02 // Spatial Mapping
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
              Precision Gate Orchestration
            </h3>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed">
              AI algorithms synchronize trailer arrival times with dock door availability, eliminating idling queues and manual check-ins instantly.
            </p>
          </div>

          {/* Caption 3: Late Scroll Phase (0.68 - 0.95) */}
          <div
            className={`transition-all duration-500 transform ${
              progress >= 0.68 && progress < 0.95
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-8 scale-95"
            } absolute max-w-xl bg-black/70 backdrop-blur-md border border-white/15 p-8 rounded-2xl shadow-2xl text-left`}
          >
            <div className="text-xs font-mono text-[#D4FF00] uppercase tracking-widest mb-2">
              Phase 03 // Autonomous Execution
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
              Self-Driving Enterprise Logistics
            </h3>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed">
              Total command center control. From ingress to egress, Terminal YOS™ turns complex operations into a predictable, zero-latency workflow.
            </p>
          </div>
        </div>

        {/* Bottom Scroll Progress Bar */}
        <div className="absolute bottom-6 left-8 right-8 z-20 pointer-events-none flex items-center gap-4">
          <span className="text-[10px] font-mono text-white/50">00:00</span>
          <div className="flex-1 h-1.5 bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#D4FF00] transition-all duration-75 shadow-[0_0_12px_rgba(212,255,0,0.8)]"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-white/50">END</span>
        </div>
      </div>
    </section>
  );
}
