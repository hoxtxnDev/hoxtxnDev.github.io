"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { HERO_CONTENT } from "@/data/projects";

export function FooterContact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    const email = HERO_CONTENT.contact.email;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }

    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <footer
      id="contact"
      className="border-t border-white/10 pt-20 pb-12 md:pt-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-2xl border border-white/12 bg-[#11151C]/85 p-7 backdrop-blur-md sm:p-10 md:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                05 // Contacto &amp; Consultoría
              </p>
              <h2 className="mt-3 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#F3F5F8] sm:text-5xl">
                ¿Necesitas consultoría técnica, auditoría o una solución digital segura?
              </h2>
              <p className="mt-4 font-mono text-xs text-[#9AA4B2]">
                {HERO_CONTENT.fullName} · {HERO_CONTENT.contact.availability}
              </p>
              <p className="mt-1.5 font-mono text-xs text-[#9AA4B2]/80">
                {HERO_CONTENT.location} · {HERO_CONTENT.contact.htbLabel}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F3F5F8] px-5 py-3 font-mono text-xs font-medium text-[#090B0E] transition-colors duration-200 hover:bg-[#38BDF8]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Correo copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{HERO_CONTENT.contact.email}</span>
                  </>
                )}
              </button>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${HERO_CONTENT.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090B0E]/85 px-4 py-2.5 font-mono text-xs text-[#F3F5F8] transition-colors hover:border-white/30"
                >
                  <Mail className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Enviar correo</span>
                </a>
                <a
                  href={HERO_CONTENT.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090B0E]/85 px-4 py-2.5 font-mono text-xs text-[#F3F5F8] transition-colors hover:border-white/30"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                </a>
                <a
                  href={HERO_CONTENT.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090B0E]/85 px-4 py-2.5 font-mono text-xs text-[#F3F5F8] transition-colors hover:border-white/30"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Barra legal / colofón */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-[#9AA4B2] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-[#F3F5F8]">
              © 2026 {HERO_CONTENT.fullName} ({HERO_CONTENT.handle})
            </span>
            <span>·</span>
            <span>HXSCAN-RUST · hoxLock · MTD-HX</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com/hoxtxnDev/HXSCAN-RUST"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F3F5F8]"
            >
              HXSCAN-RUST
            </a>
            <a
              href="https://github.com/hoxtxnDev/hoxLock"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F3F5F8]"
            >
              hoxLock
            </a>
            <a
              href="https://github.com/hoxtxnDev/MTD-HX"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F3F5F8]"
            >
              MTD-HX
            </a>
            <a
              href="#top"
              aria-label="Volver arriba"
              className="inline-flex items-center gap-1 text-[#F3F5F8] transition-colors hover:text-[#38BDF8]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
