"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const VIDEO_SRC = "/images/scrollingvedio.mp4";

const MANIFESTO_PHASES = [
  {
    range: [0.02, 0.30],
    text: "Nous réinventons l'avenir de la formation professionnelle.",
  },
  {
    range: [0.35, 0.63],
    text: "Des parcours d'apprentissage sur-mesure propulsés par l'IA.",
  },
  {
    range: [0.68, 0.96],
    text: "Passez à la vitesse supérieure avec Clic&Progress.",
  },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [videoReady, setVideoReady] = useState(false);

  // Attend que la vidéo ait chargé son premier frame
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onLoaded = () => {
      video.currentTime = 0;
      setVideoReady(true);
    };

    if (video.readyState >= 2) {
      onLoaded();
    } else {
      video.addEventListener("loadeddata", onLoaded, { once: true });
      return () => video.removeEventListener("loadeddata", onLoaded);
    }
  }, []);

  // ScrollTrigger scrub vidéo
  useEffect(() => {
    if (!videoReady) return;

    gsap.registerPlugin(ScrollTrigger);

    const video = videoRef.current;
    const hero = heroRef.current;
    if (!video || !hero) return;

    video.pause();

    let targetTime = 0;
    let rafId: number;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: "+=400%",
        pin: true,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          if (video.duration) {
            targetTime = self.progress * video.duration;
          }
        },
      });

      const syncVideo = () => {
        if (video.duration && !video.seeking) {
          const diff = Math.abs(targetTime - video.currentTime);
          if (diff > 0.02) {
            if (typeof (video as any).fastSeek === "function") {
              (video as any).fastSeek(targetTime);
            } else {
              video.currentTime = targetTime;
            }
          }
        }
        rafId = requestAnimationFrame(syncVideo);
      };
      rafId = requestAnimationFrame(syncVideo);

      // Retourne la fonction de nettoyage GSAP (revert pin avant que React démonte)
      return () => {
        cancelAnimationFrame(rafId);
        // kill(true) = revert : GSAP remet la section à sa place d'origine
        // AVANT que React appelle removeChild → évite le crash
        st.kill(true);
      };
    }, hero);

    return () => {
      cancelAnimationFrame(rafId);
      // ctx.revert() remet tous les éléments modifiés par GSAP à leur état d'origine
      ctx.revert();
    };
  }, [videoReady]);

  return (
    <section
      ref={heroRef}
      className="hero select-none overflow-hidden"
      suppressHydrationWarning
    >
      {/* Fond dégradé visible pendant le chargement de la vidéo */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(135deg, #0A0D0C 0%, #1a1a2e 50%, #16213e 100%)",
          opacity: videoReady ? 0 : 1,
          transition: "opacity 0.6s ease",
          pointerEvents: "none",
        }}
      />

      {/* Vidéo de fond */}
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        className="hero-video"
        muted
        playsInline
        preload="auto"
        disableRemotePlayback
        style={{
          opacity: videoReady ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      />

      {/* Texte manifesté au scroll */}
      <div className="relative z-10 w-full h-full flex items-center justify-center px-6 max-w-6xl mx-auto">
        {MANIFESTO_PHASES.map((phase, idx) => {
          const [start, end] = phase.range;
          const isBefore = scrollProgress < start;
          const isAfter = scrollProgress > end;
          const isActive = !isBefore && !isAfter;
          const isFirstPhaseAtLoad = idx === 0 && scrollProgress === 0;

          const localProgress = isBefore
            ? 0
            : isAfter
            ? 1
            : (scrollProgress - start) / (end - start);

          const chars = phase.text.split("");
          const typedCount = isFirstPhaseAtLoad
            ? 0
            : Math.floor(localProgress * chars.length);

          let highlightIndex = typedCount - 1;
          while (highlightIndex >= 0 && chars[highlightIndex] === " ") {
            highlightIndex--;
          }

          const isCompleted = localProgress >= 0.98;
          const shouldShow =
            isActive ||
            isFirstPhaseAtLoad ||
            (isCompleted && scrollProgress < end + 0.04);

          return (
            <div
              key={idx}
              className={`absolute transition-opacity duration-500 flex flex-col items-center justify-center text-center ${
                shouldShow
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.08] max-w-5xl text-white drop-shadow-[0_4px_15px_rgba(0,0,0,0.85)]">
                {chars.map((char, charIdx) => {
                  if (charIdx > typedCount) {
                    return (
                      <span key={charIdx} className="opacity-0">
                        {char}
                      </span>
                    );
                  }
                  if (!isCompleted && charIdx === highlightIndex) {
                    return (
                      <span
                        key={charIdx}
                        className="text-[#FF6500] inline-block font-extrabold drop-shadow-[0_0_25px_rgba(255,101,0,1)] scale-110 transition-transform duration-75"
                      >
                        {char}
                      </span>
                    );
                  }
                  return (
                    <span
                      key={charIdx}
                      className="text-white transition-colors duration-200"
                    >
                      {char}
                    </span>
                  );
                })}
              </h1>

              {/* Indicateur scroll sur la première phase */}
              {isFirstPhaseAtLoad && idx === 0 && (
                <div className="mt-12 flex flex-col items-center gap-2 animate-bounce">
                  <span className="text-white/50 text-sm font-light tracking-widest uppercase">
                    Scroll
                  </span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-white/40"
                  >
                    <path
                      d="M12 5v14M5 12l7 7 7-7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
