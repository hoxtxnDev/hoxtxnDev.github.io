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
  title: "hoxtxnDev — Software Engineering & Cybersecurity",
  description:
    "Portafolio técnico de hoxtxnDev: ingeniería determinista en Rust, seguridad ofensiva, criptografía aplicada (Argon2id RFC 9106) y metodología OSINT (MTD-HX).",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "hoxtxnDev — Software Engineering & Cybersecurity",
    description:
      "Casos técnicos (HXSCAN-RUST, hoxLock, MTD-HX), capacidades de ingeniería y notas de arquitectura.",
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
