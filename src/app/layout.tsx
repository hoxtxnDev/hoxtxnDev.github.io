import type { Metadata } from "next";
import Image from "next/image";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/FooterContact";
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
  title: {
    default: "Horacio Navarrete (hoxtxnDev) — Software Engineering & Cybersecurity",
    template: "%s — hoxtxnDev",
  },
  description:
    "Portafolio personal y bitácora técnica de Horacio Navarrete Muñoz (hoxtxnDev): ingeniería de software, seguridad ofensiva, proyectos en Rust/Python (HXSCAN-RUST, hoxLock, MTD-HX) y labs resueltos.",
  referrer: "strict-origin-when-cross-origin",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Horacio Navarrete (hoxtxnDev) — Software Engineering & Cybersecurity",
    description:
      "Proyectos de ingeniería y seguridad, bitácora de laboratorios resueltos y trayectoria técnica.",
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
        <div className="relative flex min-h-screen flex-col bg-[#090B0E]">
          {/* Fondo arquitectónico monocromo fijo compartido entre todas las pestañas */}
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

            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(9, 11, 14, 0.45) 0%, rgba(9, 11, 14, 0.68) 38%, rgba(9, 11, 14, 0.88) 76%, rgba(9, 11, 14, 0.95) 100%)",
              }}
            />

            <div
              className="absolute inset-x-0 top-0 h-[440px]"
              style={{
                background:
                  "radial-gradient(ellipse 68% 58% at 50% -10%, rgba(56, 189, 248, 0.09), transparent 72%)",
              }}
            />
          </div>

          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </div>
      </body>
    </html>
  );
}
