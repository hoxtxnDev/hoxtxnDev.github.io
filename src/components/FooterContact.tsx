"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Mail, Shield } from "lucide-react";
import { HERO_CONTENT } from "@/data/projects";

export function FooterContact() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  async function handleCopyEmail() {
    const email = HERO_CONTENT.contact.email;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        setCopyState("copied");
      } else {
        setCopyState("failed");
      }
    } catch {
      setCopyState("failed");
    }

    window.setTimeout(() => setCopyState("idle"), 2400);
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
          Contacto directo
        </p>
        <h1 className="mt-2.5 text-3xl font-medium tracking-[-0.03em] text-[#F3F5F8] sm:text-5xl">
          Hablemos de tecnología, seguridad o algún proyecto técnico.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
          Abierto a conversar sobre oportunidades en ciberseguridad (AppSec / SOC / Pentesting), desarrollo de software, CTFs o colaboraciones open source.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        {/* Tarjeta principal de correo */}
        <div className="rounded-2xl border border-white/12 bg-[#11151C]/85 p-7 backdrop-blur-md sm:p-9">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
            Canal principal
          </p>
          <p className="mt-3 font-mono text-lg text-[#F3F5F8] sm:text-2xl">
            {HERO_CONTENT.contact.email}
          </p>
          <p className="mt-2 text-sm text-[#9AA4B2]">
            {HERO_CONTENT.location}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F3F5F8] px-5 py-2.5 font-mono text-xs font-medium text-[#090B0E] transition-colors duration-200 hover:bg-[#38BDF8]"
            >
              {copyState === "copied" ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Correo copiado</span>
                </>
              ) : copyState === "failed" ? (
                <span>Selecciona y copia el correo</span>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copiar correo</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${HERO_CONTENT.contact.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090B0E]/85 px-5 py-2.5 font-mono text-xs text-[#F3F5F8] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
            >
              <Mail className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Abrir cliente de correo</span>
            </a>
          </div>
        </div>

        {/* Perfiles y divulgación */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/12 bg-[#11151C]/85 p-7 backdrop-blur-md">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
              Perfiles y verificación
            </p>
            <ul className="mt-4 divide-y divide-white/10 font-mono text-xs">
              <li className="py-3 first:pt-0">
                <a
                  href={HERO_CONTENT.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-[#F3F5F8] transition-colors hover:text-[#38BDF8]"
                >
                  <span>github.com/hoxtxnDev</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                </a>
              </li>
              <li className="py-3">
                <a
                  href={HERO_CONTENT.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-[#F3F5F8] transition-colors hover:text-[#38BDF8]"
                >
                  <span>linkedin.com/in/horacio-navarrete</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                </a>
              </li>
              <li className="py-3 text-[#9AA4B2]">
                <span>{HERO_CONTENT.contact.htbLabel}</span>
              </li>
              <li className="py-3 last:pb-0">
                <a
                  href="/.well-known/security.txt"
                  className="flex items-center justify-between text-[#9AA4B2] transition-colors hover:text-[#38BDF8]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Shield className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                    /.well-known/security.txt (RFC 9116)
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <p className="border-t border-white/10 pt-4 font-mono text-[11px] text-[#9AA4B2]">
            {HERO_CONTENT.contact.availability}
          </p>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#090B0E]/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-7 font-mono text-xs text-[#9AA4B2] sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[#F3F5F8]">
            © 2026 {HERO_CONTENT.fullName} ({HERO_CONTENT.handle})
          </span>
          <span>·</span>
          <a
            href="/.well-known/security.txt"
            className="transition-colors hover:text-[#38BDF8]"
          >
            security.txt
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link href="/proyectos/" className="transition-colors hover:text-[#F3F5F8]">
            Proyectos
          </Link>
          <Link href="/labs/" className="transition-colors hover:text-[#F3F5F8]">
            Labs / Vlog
          </Link>
          <Link href="/trayectoria/" className="transition-colors hover:text-[#F3F5F8]">
            Trayectoria
          </Link>
          <Link href="/contacto/" className="transition-colors hover:text-[#38BDF8]">
            Contacto
          </Link>
        </div>
      </div>
    </footer>
  );
}
