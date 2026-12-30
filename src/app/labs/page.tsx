import type { Metadata } from "next";
import { LabsVlogGrid } from "@/components/LabsVlogGrid";
import { LabsSection } from "@/components/LabsSection";

export const metadata: Metadata = {
  title: "Labs / Vlog",
  description:
    "Bitácora técnica y vlog de laboratorios resueltos por hoxtxnDev: Hack The Box, red/SOC con Suricata, AppSec y notas de arquitectura.",
};

export default function LabsPage() {
  return (
    <>
      <LabsVlogGrid />
      <LabsSection />
    </>
  );
}
