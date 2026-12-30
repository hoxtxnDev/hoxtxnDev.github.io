import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { HeroReel } from "@/components/HeroReel";
import { WorkGrid } from "@/components/WorkGrid";
import { Capabilities } from "@/components/Capabilities";
import { ExperienceSection } from "@/components/ExperienceSection";
import { LabsSection } from "@/components/LabsSection";
import { FooterContact } from "@/components/FooterContact";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#090B0E]">
      {/* Fondo arquitectónico monocromo fijo adaptado a estética editorial oscura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <Image
          src="/media/hero-architecture.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_60%] opacity-[0.34] grayscale contrast-125 brightness-[0.62]"
        />

        {/* Veladura editorial que preserva la geometría arquitectónica y garantiza contraste AAA */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(9, 11, 14, 0.45) 0%, rgba(9, 11, 14, 0.68) 38%, rgba(9, 11, 14, 0.88) 76%, rgba(9, 11, 14, 0.95) 100%)",
          }}
        />

        {/* Resplandor técnico azul frío muy contenido en el eje superior */}
        <div
          className="absolute inset-x-0 top-0 h-[440px]"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% -10%, rgba(56, 189, 248, 0.09), transparent 72%)",
          }}
        />
      </div>

      {/* Contenido sobre el fondo arquitectónico */}
      <div className="relative z-10">
        <Navbar />

        <main>
          <HeroReel />
          <WorkGrid />
          <Capabilities />
          <ExperienceSection />
          <LabsSection />
        </main>

        <FooterContact />
      </div>
    </div>
  );
}
