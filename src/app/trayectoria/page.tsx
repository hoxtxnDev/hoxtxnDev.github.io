import type { Metadata } from "next";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Capabilities } from "@/components/Capabilities";

export const metadata: Metadata = {
  title: "Trayectoria",
  description:
    "Experiencia técnica, divulgación ante PDI Chile, certificaciones (CCST, LCSPC, eJPT, Security+, CPTS), logros CTF y stack de Horacio Navarrete.",
};

export default function TrayectoriaPage() {
  return (
    <>
      <ExperienceSection />
      <Capabilities />
    </>
  );
}
