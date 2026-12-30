import type { Metadata } from "next";
import { FooterContact } from "@/components/FooterContact";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacto directo con Horacio Navarrete (hoxtxnDev): correo, GitHub, LinkedIn, Hack The Box y security.txt.",
};

export default function ContactoPage() {
  return <FooterContact />;
}
