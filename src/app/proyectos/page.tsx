import type { Metadata } from "next";
import { WorkGrid } from "@/components/WorkGrid";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Casos técnicos de hoxtxnDev: HXSCAN-RUST v3.0, hoxLock (Argon2id RFC 9106) y MTD-HX (framework OSINT de 8 fases).",
};

export default function ProyectosPage() {
  return <WorkGrid />;
}
