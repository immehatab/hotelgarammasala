import { useState, useEffect, useCallback } from "react";
import Lenis from "@studio-freight/lenis";
import CustomCursor from "@/components/CustomCursor";
import FloatingParticles from "@/components/FloatingParticles";
import CinematicIntro from "@/components/CinematicIntro";
import CinematicNav from "@/components/CinematicNav";
import HeroPortal from "@/components/HeroPortal";
import ChapterFire from "@/components/ChapterFire";
import ChapterKitchen from "@/components/ChapterKitchen";
import ChapterFeast from "@/components/ChapterFeast";
import ChapterMemory from "@/components/ChapterMemory";
import ChapterNight from "@/components/ChapterNight";
import CinematicFooter from "@/components/CinematicFooter";

const Index = () => {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  // Lenis smooth scroll
  useEffect(() => {
    if (!introComplete) return;

    const lenis = new Lenis({
      duration: 1.8,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, [introComplete]);

  return (
    <div className="bg-void min-h-screen noise-overlay">
      <CinematicIntro onComplete={handleIntroComplete} />

      {introComplete && (
        <>
          <CustomCursor />
          <FloatingParticles />
          <CinematicNav />

          <main>
            <HeroPortal />
            <ChapterFire />
            <ChapterKitchen />
            <ChapterFeast />
            <ChapterMemory />
            <ChapterNight />
          </main>

          <CinematicFooter />
        </>
      )}
    </div>
  );
};

export default Index;
