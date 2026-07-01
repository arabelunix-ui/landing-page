import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoWall from "@/components/LogoWall";
import IntelligentBridge from "@/components/IntelligentBridge";
import AutonomousWorkflows from "@/components/AutonomousWorkflows";
import YOSSection from "@/components/YOSSection";
import BenefitsGrid from "@/components/BenefitsGrid";
import BuiltByIndustry from "@/components/BuiltByIndustry";
import HowItWorks from "@/components/HowItWorks";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0D0C] text-[#F0F2F0] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        {/* <LogoWall />
        <IntelligentBridge />
        <AutonomousWorkflows />
        <YOSSection />
        <BenefitsGrid />
        <BuiltByIndustry />
        <HowItWorks />
        <ContactCTA /> */}
      </main>
      {/* <Footer /> */}
    </div>
  );
}


