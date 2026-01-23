"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import HeroSequence from "@/components/HeroSequence";
import Origins from "@/components/sections/Origins";
import Philosophy from "@/components/sections/Philosophy";
import Players from "@/components/sections/Players";
import Achievements from "@/components/sections/Achievements";
import AboutOwner from "@/components/sections/AboutOwner";
import Community from "@/components/sections/Community";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="min-h-screen bg-aurora-navy text-white selection:bg-aurora-gold selection:text-aurora-navy">
      <HeroSequence />
      <Origins />
      <Philosophy />
      <Players />
      <Achievements />
      <AboutOwner />
      <Community />
    </main>
  );
}
