"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0A0D0C] border-t border-[#1F2925] pt-20 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Bold Brand Statement */}
        <div className="pb-16 border-b border-[#1F2925] flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="text-xs font-mono text-[#D4FF00] uppercase tracking-widest mb-4">
              // TERMINAL INDUSTRIES
            </div>
            <h2 className="text-4xl sm:text-6xl font-light tracking-tight text-[#F0F2F0]">
              The yard of the future starts today.
            </h2>
          </div>
          <Link
            href="#contact"
            className="px-8 py-4 rounded-full bg-[#D4FF00] text-[#0A0D0C] font-semibold text-sm hover:bg-[#bce600] transition-all inline-block text-center whitespace-nowrap shadow-[0_0_20px_rgba(212,255,0,0.15)]"
          >
            Get Started
          </Link>
        </div>

        {/* Middle Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-16 border-b border-[#1F2925]">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative w-36 h-9">
                <Image
                  src="/images/logos/terminal-industries-com_-1.webp"
                  alt="Terminal Industries"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-xs text-[#8F9E98] leading-relaxed max-w-xs">
              AI-native technology turning manual logistics tasks into connected autonomous missions.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F0F2F0] mb-4">Platform</h3>
            <ul className="space-y-3 text-sm text-[#8F9E98]">
              <li><Link href="#system" className="hover:text-[#D4FF00] transition-colors">Yard Operating System (YOS™)</Link></li>
              <li><Link href="#system" className="hover:text-[#D4FF00] transition-colors">Computer Vision OCR</Link></li>
              <li><Link href="#system" className="hover:text-[#D4FF00] transition-colors">Autonomous Spotting</Link></li>
              <li><Link href="#how-it-works" className="hover:text-[#D4FF00] transition-colors">Hardware & Sensors</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F0F2F0] mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-[#8F9E98]">
              <li><Link href="#about" className="hover:text-[#D4FF00] transition-colors">About Terminal</Link></li>
              <li><Link href="#markets" className="hover:text-[#D4FF00] transition-colors">Customers & Markets</Link></li>
              <li><Link href="#resources" className="hover:text-[#D4FF00] transition-colors">News & Case Studies</Link></li>
              <li><Link href="#contact" className="hover:text-[#D4FF00] transition-colors">Careers (Hiring AI Engineers)</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F0F2F0] mb-4">Legal & Security</h3>
            <ul className="space-y-3 text-sm text-[#8F9E98]">
              <li><a href="#" className="hover:text-[#D4FF00] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#D4FF00] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#D4FF00] transition-colors">SOC 2 Type II Security</a></li>
              <li><a href="#" className="hover:text-[#D4FF00] transition-colors">System Status</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8F9E98]">
          <div>© 2026 Terminal Industries, Inc. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#F0F2F0] transition-colors">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#F0F2F0] transition-colors">X (Twitter)</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
