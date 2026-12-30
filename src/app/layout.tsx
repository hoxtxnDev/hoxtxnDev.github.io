import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Horacio Navarrete (hoxtxnDev) — Consultor Informática & Ciberseguridad",
  description:
    "Portafolio personal de Horacio Navarrete Muñoz (hoxtxnDev): consultoría informática, soluciones digitales seguras, seguridad ofensiva, operaciones SOC y proyectos técnicos (HXSCAN-RUST, hoxLock, MTD-HX).",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Horacio Navarrete (hoxtxnDev) — Consultor Informática & Ciberseguridad",
    description:
      "Consultoría informática, soluciones digitales enfocadas en ciberseguridad, trayectoria certificada y casos técnicos.",
    type: "website",
    locale: "es_CL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#090B0E] font-sans text-[#F3F5F8] antialiased">
        {children}
      </body>
    </html>
  );
}
