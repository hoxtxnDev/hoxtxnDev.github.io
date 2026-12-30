"use client";

import Image from "next/image";
import type { RefObject } from "react";
import type { MediaAspectRatio, MediaPreviewId } from "@/types/portfolio";

export interface MediaSlotProps {
  src?: string;
  label: string;
  aspectRatio?: MediaAspectRatio;
  className?: string;
  isPlaying?: boolean;
  videoRef?: RefObject<HTMLVideoElement | null>;
  previewId?: MediaPreviewId;
}

const VIDEO_EXTENSIONS = /\.(mp4|webm|ogg|mov)$/i;

function TechnicalPreview({
  previewId,
  isPlaying,
}: {
  previewId: MediaPreviewId;
  isPlaying: boolean;
}) {
  switch (previewId) {
    case "hxscan-cover":
    case "hxscan-stealth":
      return (
        <div className="w-full max-w-lg rounded-lg border border-white/10 bg-[#090B0E]/90 p-3.5 text-left font-mono text-[11px] leading-relaxed shadow-xl sm:p-4">
          <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-[#9AA4B2]">
            <span className="text-[#F3F5F8]">hxscan-rust v3.0 // std-only</span>
            <span className={isPlaying ? "text-[#38BDF8]" : "text-[#9AA4B2]"}>
              {isPlaying ? "RUNNING · STEALTH" : "MEDIATOR READY"}
            </span>
          </div>
          <p className="text-[#9AA4B2]">
            <span className="text-[#38BDF8]">$</span> hxscan --target 10.10.x.x --stealth --tls-audit
          </p>
          <p className="mt-1.5 text-[#F3F5F8]/90">
            [Discovery] -&gt; ScanEvent::HostReachable (rtt=14ms)
          </p>
          <p className="text-[#F3F5F8]/80">
            [Scanner]   -&gt; 22/tcp, 443/tcp, 8443/tcp open
          </p>
          <p className="text-[#38BDF8]">
            [Honeypot]  -&gt; behavioral_score=0.04 (clean · no trap)
          </p>
          <p className="text-[#9AA4B2]">
            [TLS/X.509] -&gt; TLSv1.3 · CN=edge.lab.local · Report emitted
          </p>
        </div>
      );

    case "hxscan-mediator":
      return (
        <div className="w-full max-w-lg rounded-lg border border-white/10 bg-[#090B0E]/90 p-4 text-left font-mono text-[10px] shadow-xl">
          <div className="mb-3 flex items-center justify-between text-[#9AA4B2]">
            <span className="text-[#38BDF8]">PURE MEDIATOR // 0 CROSS-IMPORTS</span>
            <span>src/controller.rs</span>
          </div>
          <div className="rounded border border-[#38BDF8]/40 bg-[#11151C] px-3 py-2 text-center text-xs text-[#F3F5F8]">
            ScanController (ScanEvent ⇄ MediatorDirective)
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[#9AA4B2]">
            {["Discovery", "Scanner", "Fingerprint", "Honeypot", "Audit", "Report"].map(
              (colleague) => (
                <div
                  key={colleague}
                  className="rounded border border-white/10 bg-[#11151C]/80 px-2 py-1.5 text-[#F3F5F8]/90"
                >
                  {colleague}
                </div>
              )
            )}
          </div>
        </div>
      );

    case "hxscan-tls":
      return (
        <div className="w-full max-w-sm rounded-lg border border-white/10 bg-[#090B0E]/90 p-3.5 text-left font-mono text-[10px] leading-relaxed shadow-xl">
          <p className="text-[#38BDF8]">X.509 CERTIFICATE INSPECTOR</p>
          <div className="mt-2 space-y-1 text-[#9AA4B2]">
            <p>
              SUBJECT : <span className="text-[#F3F5F8]">CN=api.target.local</span>
            </p>
            <p>
              CIPHER  : <span className="text-[#F3F5F8]">TLS_AES_256_GCM_SHA384</span>
            </p>
            <p>
              ISSUER  : <span className="text-[#F3F5F8]">Zero-Dep DER Parser</span>
            </p>
            <p>
              STATUS  : <span className="text-[#38BDF8]">AUDIT REPORT EXPORTED</span>
            </p>
          </div>
        </div>
      );

    case "hoxlock-cover":
    case "hoxlock-cli":
      return (
        <div className="w-full max-w-lg rounded-lg border border-white/10 bg-[#090B0E]/90 p-3.5 text-left font-mono text-[11px] leading-relaxed shadow-xl sm:p-4">
          <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-[#9AA4B2]">
            <span className="text-[#F3F5F8]">hoxLock // RFC 9106 CLI</span>
            <span className="text-[#38BDF8]">0.14s · 0 runtime deps</span>
          </div>
          <p className="text-[#9AA4B2]">
            <span className="text-[#38BDF8]">$</span> hoxlock --length 24 --argon2id
          </p>
          <p className="mt-1.5 text-[#F3F5F8]">
            ENTROPY : OsRng (Kernel CSPRNG · A-Z / a-z / 0-9 / sym)
          </p>
          <p className="text-[#38BDF8]">
            PARAMS  : m=65536 KiB (64 MiB), t=3, p=1 · unique salt
          </p>
          <p className="truncate text-[#9AA4B2]">
            HASH    : $argon2id$v=19$m=65536,t=3,p=1$...
          </p>
        </div>
      );

    case "hoxlock-bench":
      return (
        <div className="w-full max-w-sm rounded-lg border border-white/10 bg-[#090B0E]/90 p-3.5 text-left font-mono text-[10px] shadow-xl">
          <p className="text-[#38BDF8]">RFC 9106 TELEMETRY</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded border border-white/10 bg-[#11151C] p-2">
              <p className="text-[#9AA4B2]">LATENCY</p>
              <p className="mt-0.5 text-xs text-[#F3F5F8]">&lt; 0.20s</p>
            </div>
            <div className="rounded border border-white/10 bg-[#11151C] p-2">
              <p className="text-[#9AA4B2]">MEMORY</p>
              <p className="mt-0.5 text-xs text-[#F3F5F8]">64 MiB</p>
            </div>
            <div className="rounded border border-white/10 bg-[#11151C] p-2">
              <p className="text-[#9AA4B2]">PASSES / THREAD</p>
              <p className="mt-0.5 text-xs text-[#F3F5F8]">3p · 1t</p>
            </div>
            <div className="rounded border border-white/10 bg-[#11151C] p-2">
              <p className="text-[#9AA4B2]">BINARY</p>
              <p className="mt-0.5 text-xs text-[#38BDF8]">Auto-Release</p>
            </div>
          </div>
        </div>
      );

    case "mtdhx-cover":
    case "mtdhx-phases":
      return (
        <div className="w-full max-w-lg rounded-lg border border-white/10 bg-[#090B0E]/90 p-3.5 text-left font-mono text-[10px] shadow-xl sm:p-4">
          <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2 text-[#9AA4B2]">
            <span className="text-[#F3F5F8]">MTD-HX // 8-PHASE OSINT FRAMEWORK</span>
            <span className="text-[#38BDF8]">PDI ACKNOWLEDGED</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {[
              "01 Alcance",
              "02 Hipótesis",
              "03 OSINT",
              "04 Timeline",
              "05 Correlación",
              "06 Riesgos",
              "07 Marco Legal",
              "08 Divulgación",
            ].map((phase) => (
              <div
                key={phase}
                className="rounded border border-white/10 bg-[#11151C] px-2 py-1.5 text-[#F3F5F8]/85"
              >
                {phase}
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-[#9AA4B2]">
            MITRE ATT&amp;CK · Ley 19.628 · Ley 21.663 · 100% fuentes públicas
          </p>
        </div>
      );

    case "mtdhx-case":
      return (
        <div className="w-full max-w-sm rounded-lg border border-white/10 bg-[#090B0E]/90 p-3.5 text-left font-mono text-[10px] leading-relaxed shadow-xl">
          <p className="text-[#38BDF8]">CASE VALIDATION // DIC 2025</p>
          <p className="mt-1.5 text-[#F3F5F8]">
            Clínica Dávila · Estudio de Re-identificación
          </p>
          <p className="mt-1 text-[#9AA4B2]">
            • Sin descarga ni acceso a datos filtrados
          </p>
          <p className="text-[#9AA4B2]">
            • Mapeo legal: Ley 19.628 &amp; Ley 21.663
          </p>
          <p className="text-[#38BDF8]">
            • Acuse formal: Brigada Cibercrimen PDI
          </p>
        </div>
      );
  }
}

export function MediaSlot({
  src,
  label,
  aspectRatio = "16/9",
  className = "",
  isPlaying = false,
  videoRef,
  previewId,
}: MediaSlotProps) {
  const ratioClass = aspectRatio === "4/3" ? "aspect-[4/3]" : "aspect-video";
  const ratioLabel = aspectRatio === "4/3" ? "4:3" : "16:9";

  if (src) {
    const isVideo = VIDEO_EXTENSIONS.test(src);

    return (
      <div
        className={`relative w-full overflow-hidden rounded-lg border border-white/10 bg-[#0D1016] ${ratioClass} ${className}`}
      >
        {isVideo ? (
          <video
            ref={videoRef}
            src={src}
            aria-label={label}
            playsInline
            muted
            loop
            className="h-full w-full object-cover"
          />
        ) : (
          <Image
            src={src}
            alt={label}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 960px"
            className="object-cover"
          />
        )}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${label} — captura o video reemplazable en /public/media/`}
      className={`group/media relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed border-white/15 bg-[#0C0F14]/90 px-4 py-10 text-center transition-colors duration-300 sm:px-6 ${ratioClass} ${className}`}
    >
      {/* Grilla técnica sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.032)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.032)_1px,transparent_1px)] bg-[size:28px_28px]"
      />

      {/* Resplandor editorial contenido */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isPlaying ? "opacity-100" : "opacity-65"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(56, 189, 248, 0.085), transparent 64%)",
        }}
      />

      {/* Marcas de registro en las 4 esquinas */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-white/25"
      />

      {/* Barra superior de telemetría */}
      <div className="pointer-events-none absolute inset-x-4 top-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#9AA4B2]/80">
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isPlaying ? "animate-pulse bg-[#38BDF8]" : "bg-white/35"
            }`}
          />
          {isPlaying ? "LIVE PREVIEW // ACTIVE" : "TECHNICAL PREVIEW"}
        </span>
        <span>{ratioLabel}</span>
      </div>

      {/* Contenido técnico visual (evita aspecto vacío) + etiqueta de slot */}
      <div className="relative z-10 flex w-full flex-col items-center gap-3">
        {previewId ? (
          <TechnicalPreview previewId={previewId} isPlaying={isPlaying} />
        ) : (
          <p className="max-w-md text-xs font-medium tracking-[-0.01em] text-[#F3F5F8] sm:text-sm">
            {label}
          </p>
        )}

        <p className="hidden items-center gap-1.5 rounded border border-white/10 bg-[#11151C]/90 px-2.5 py-0.5 font-mono text-[10px] text-[#9AA4B2] sm:inline-flex">
          <span className="text-[#38BDF8]">/public/media/</span>
          <span className="max-w-[320px] truncate">{label}</span>
        </p>
      </div>
    </div>
  );
}
