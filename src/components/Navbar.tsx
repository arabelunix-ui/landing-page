"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDownIcon, MenuIcon, CloseIcon } from "./ui/icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Formations", href: "#formations", hasDropdown: true },
    { label: "Méthodologie", href: "#methodologie", hasDropdown: false },
    { label: "Plateforme IA", href: "#ia-platform", hasDropdown: false },
    { label: "Réalisations", href: "#clients", hasDropdown: false },
    { label: "À Propos", href: "#about", hasDropdown: false },
  ];

  return (
    <>
      <header
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-[1200px] transition-all duration-500 rounded-2xl border ${
          scrolled
            ? "bg-[#1A1A1A]/90 backdrop-blur-2xl border-[#FF6500]/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)] py-2.5 px-6"
            : "bg-[#1A1A1A]/75 backdrop-blur-xl border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.5)] py-3 px-6"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo officiel Clic&Progress */}
          <Link
            href="/"
            className="flex items-center px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 hover:border-[#FF6500]/60 hover:shadow-[0_0_20px_rgba(255,101,0,0.25)] transition-all duration-300 group"
          >
            <Image
              src="/ClickandProgressLogo.png"
              alt="Clic&Progress"
              width={180}
              height={42}
              className="h-9 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105"
              priority
            />
          </Link>

          {/* Liens de navigation centraux */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center gap-1.5 text-sm font-medium text-[#FAF8F4]/90 hover:text-[#FF6500] transition-colors duration-200 group"
              >
                <span>{link.label}</span>
                {link.hasDropdown && (
                  <ChevronDownIcon className="w-3.5 h-3.5 text-white/50 group-hover:text-[#FF6500] transition-transform duration-200 group-hover:translate-y-0.5" />
                )}
              </Link>
            ))}
          </nav>

          {/* Action de droite : Contact / Boutons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Icône de contact direct */}
            <div className="relative">
              <button
                onClick={() => setPhoneOpen(!phoneOpen)}
                aria-label="Contact direct"
                className="p-2.5 rounded-xl border border-white/20 bg-white/5 hover:bg-[#FF6500]/15 hover:border-[#FF6500] text-white hover:text-[#FF6500] transition-all duration-200 flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </button>

              {phoneOpen && (
                <div className="absolute right-0 mt-3 w-72 p-5 bg-[#1A1A1A] border border-[#FF6500]/40 rounded-2xl shadow-2xl z-50 text-xs animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="flex items-center gap-2 text-[#FF6500] font-mono font-bold mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#FF6500] animate-ping" />
                    LIGNE DIRECTE // CLERMONT
                  </div>
                  <p className="text-white text-sm font-semibold mb-1">
                    04 73 00 00 00
                  </p>
                  <p className="text-[#FAF8F4]/70 leading-relaxed">
                    Accompagnement pédagogique & conseil en transformation des compétences.
                  </p>
                </div>
              )}
            </div>

            {/* Bouton secondaire */}
            <Link
              href="#contact"
              className="px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-xs tracking-wider uppercase hover:bg-white hover:text-black hover:scale-[1.03] active:scale-95 transition-all duration-200"
            >
              Programme
            </Link>

            {/* Bouton principal Orange */}
            <Link
              href="#contact"
              className="px-6 py-2.5 rounded-xl bg-[#FF6500] text-white font-bold text-xs tracking-widest uppercase hover:bg-[#ff7a21] hover:scale-[1.03] active:scale-95 transition-all duration-200 shadow-[0_0_25px_rgba(255,101,0,0.4)]"
            >
              Échanger
            </Link>
          </div>

          {/* Menu Hamburger Mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#FF6500] transition-colors"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Drawer Mobile */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-24 z-40 bg-[#1A1A1A]/95 backdrop-blur-2xl border border-[#FF6500]/30 rounded-2xl p-6 shadow-2xl lg:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="space-y-4 mb-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-lg font-medium text-[#FAF8F4] hover:text-[#FF6500] py-2 border-b border-white/10"
              >
                <span>{link.label}</span>
                {link.hasDropdown && <span className="text-xs font-mono opacity-50">&darr;</span>}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3">
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-center text-xs tracking-wider uppercase"
            >
              Programme
            </Link>
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 rounded-xl bg-[#FF6500] text-white font-bold text-center text-xs tracking-widest uppercase shadow-[0_0_20px_rgba(255,101,0,0.4)]"
            >
              Échanger sous 48h
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
