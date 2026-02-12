import { useState, useEffect, useCallback } from "react";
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

  // Native smooth scroll CSS instead of Lenis to avoid lag
  useEffect(() => {
    if (introComplete) {
      document.documentElement.style.scrollBehavior = "smooth";
    }
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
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
