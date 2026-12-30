"use client";

import Image from "next/image";
import type { RefObject } from "react";
import type { MediaAspectRatio } from "@/types/portfolio";

export interface MediaSlotProps {
  src?: string;
  label: string;
  aspectRatio?: MediaAspectRatio;
  className?: string;
  isPlaying?: boolean;
  videoRef?: RefObject<HTMLVideoElement | null>;
}

const VIDEO_EXTENSIONS = /\.(mp4|webm|ogg|mov)$/i;

export function MediaSlot({
  src,
  label,
  aspectRatio = "16/9",
  className = "",
  isPlaying = false,
  videoRef,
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
      aria-label={`${label} — media pendiente en /public/media/`}
      className={`group/media relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed border-white/15 bg-[#0C0F14] px-6 py-8 text-center transition-colors duration-300 ${ratioClass} ${className}`}
    >
      {/* Grilla técnica sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:28px_28px]"
      />

      {/* Resplandor técnico muy contenido */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isPlaying ? "opacity-100" : "opacity-60"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.08), transparent 62%)",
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

      {/* Metadatos superiores */}
      <div className="pointer-events-none absolute inset-x-4 top-3.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#9AA4B2]/80">
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isPlaying ? "animate-pulse bg-[#38BDF8]" : "bg-white/30"
            }`}
          />
          {isPlaying ? "PREVIEW SIGNAL // ACTIVE" : "MEDIA SLOT // PENDING"}
        </span>
        <span>{ratioLabel}</span>
      </div>

      {/* Etiqueta central */}
      <div className="relative z-10 max-w-md space-y-2.5">
        <p className="text-xs font-medium tracking-[-0.01em] text-[#F3F5F8] sm:text-sm">
          {label}
        </p>
        <p className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-[#11151C]/90 px-2.5 py-1 font-mono text-[11px] text-[#9AA4B2]">
          <span className="text-[#38BDF8]">/public/media/</span>
          <span>· captura / video pendiente</span>
        </p>
      </div>
    </div>
  );
}
