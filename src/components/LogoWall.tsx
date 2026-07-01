"use client";

import React from "react";
import Image from "next/image";

export default function LogoWall() {
  const logos = [
    { name: "DSV", src: "/images/logos/dsv-b-w.svg", alt: "DSV Global Transport and Logistics" },
    { name: "Bimbo", src: "/images/logos/bimbo.svg", alt: "Grupo Bimbo" },
    { name: "Goodyear", src: "/images/logos/goodyear2.svg", alt: "Goodyear Tires" },
    { name: "Ocean Spray", src: "/images/logos/ocean-spray-2.svg", alt: "Ocean Spray" },
    { name: "Prologis", src: "/images/logos/prologis.svg", alt: "Prologis Logistics Real Estate" },
    { name: "Ryder", src: "/images/logos/ryder-green.svg", alt: "Ryder Supply Chain Solutions" },
    { name: "HP", src: "/images/logos/hp.svg", alt: "HP Inc." },
    { name: "NFI", src: "/images/logos/nfi.svg", alt: "NFI Industries" },
    { name: "Nine West", src: "/images/logos/nine-west-b-w-200-x-100-px-1.svg", alt: "Nine West" },
    { name: "Foxconn", src: "/images/logos/foxconn-b-w.svg", alt: "Foxconn" },
    { name: "Kasper", src: "/images/logos/kasper-logo.png", alt: "Kasper Group" },
    { name: "RAC", src: "/images/logos/rac-b-w-website.svg", alt: "Rent-A-Center" },
  ];

  return (
    <section id="markets" className="py-16 bg-[#0A0D0C] border-y border-[#1F2925]">
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#8F9E98]">
          Powering the yards behind the brands you know
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-px bg-[#1F2925] border border-[#1F2925] rounded-xl overflow-hidden">
          {logos.map((logo, idx) => (
            <div
              key={idx}
              className="group bg-[#0A0D0C] h-28 p-6 flex items-center justify-center hover:bg-[#111614] transition-all duration-300 relative overflow-hidden"
            >
              <div className="relative w-full h-12 flex items-center justify-center opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 filter grayscale group-hover:filter-none">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
