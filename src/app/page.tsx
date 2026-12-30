import { Navbar } from "@/components/Navbar";
import { HeroReel } from "@/components/HeroReel";
import { WorkGrid } from "@/components/WorkGrid";
import { Capabilities } from "@/components/Capabilities";
import { LabsSection } from "@/components/LabsSection";
import { FooterContact } from "@/components/FooterContact";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#090B0E]">
      {/* Brillo ambiental superior ultra sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% -10%, rgba(56, 189, 248, 0.08), transparent 72%)",
        }}
      />

      <Navbar />

      <main>
        <HeroReel />
        <WorkGrid />
        <Capabilities />
        <LabsSection />
      </main>

      <FooterContact />
    </div>
  );
}
