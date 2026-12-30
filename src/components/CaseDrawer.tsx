"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectCase } from "@/types/portfolio";
import { MediaSlot } from "@/components/MediaSlot";

interface CaseDrawerProps {
  project: ProjectCase | null;
  onClose: () => void;
}

export function CaseDrawer({ project, onClose }: CaseDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Panel lateral */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 310 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-white/10 bg-[#0D1016]/95 text-[#F3F5F8] shadow-2xl backdrop-blur-xl"
          >
            {/* Header fijo del Drawer */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-[#090B0E]/90 px-6 py-5 backdrop-blur-md">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9AA4B2]">
                  <span className="text-[#38BDF8]">{project.category}</span>
                  <span>/</span>
                  <span>{project.year}</span>
                  <span>/</span>
                  <span>{project.context}</span>
                </div>
                <h2
                  id="case-drawer-title"
                  className="mt-1.5 text-2xl font-medium tracking-[-0.03em] text-[#F3F5F8]"
                >
                  {project.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle del caso"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#11151C] px-3 py-2 font-mono text-xs text-[#9AA4B2] transition-colors hover:border-white/25 hover:text-[#F3F5F8]"
              >
                <span className="hidden sm:inline">ESC</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Contenido scrolleable */}
            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6 sm:px-7">
              <p className="text-base leading-relaxed text-[#9AA4B2]">
                {project.subtitle}
              </p>

              {/* Cover */}
              <MediaSlot
                src={project.media.coverSrc}
                label={project.media.coverLabel}
                aspectRatio="16/9"
                previewId={project.media.coverPreviewId}
              />

              {/* Métricas clave */}
              <div className="grid gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-[#11151C] p-3.5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9AA4B2]">
                      {metric.label}
                    </p>
                    <p className="mt-1.5 font-mono text-xs font-medium text-[#F3F5F8]">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bloques técnicos: Problema, Arquitectura, Trade-off */}
              <div className="space-y-6 border-t border-white/10 pt-6">
                <section aria-labelledby="drawer-problem">
                  <h3
                    id="drawer-problem"
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]"
                  >
                    01 // Problema
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#9AA4B2]">
                    {project.problem}
                  </p>
                </section>

                <section aria-labelledby="drawer-architecture">
                  <h3
                    id="drawer-architecture"
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]"
                  >
                    02 // Arquitectura
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#F3F5F8]/90">
                    {project.architecture}
                  </p>
                </section>

                <section
                  aria-labelledby="drawer-tradeoff"
                  className="rounded-xl border border-white/10 bg-[#11151C]/80 p-4"
                >
                  <h3
                    id="drawer-tradeoff"
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]"
                  >
                    03 // Trade-off
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#9AA4B2]">
                    {project.tradeOff}
                  </p>
                </section>
              </div>

              {/* Stack */}
              <div className="space-y-3 border-t border-white/10 pt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9AA4B2]">
                  Stack &amp; Principios
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#11151C] px-2.5 py-1 font-mono text-[11px] text-[#F3F5F8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Galería */}
              <div className="space-y-4 border-t border-white/10 pt-6 pb-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9AA4B2]">
                    04 // Galería técnica
                  </h3>
                  <span className="font-mono text-[11px] text-[#9AA4B2]">
                    {project.media.gallery.length} vistas
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {project.media.gallery.map((item) => (
                    <div
                      key={item.label}
                      className={item.aspectRatio === "16/9" ? "sm:col-span-2" : ""}
                    >
                      <MediaSlot
                        src={item.src}
                        label={item.label}
                        aspectRatio={item.aspectRatio}
                        previewId={item.previewId}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer fijo con link al repositorio */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#090B0E]/95 px-6 py-4 backdrop-blur-md">
              <span className="truncate font-mono text-xs text-[#9AA4B2]">
                {project.repoUrl.replace("https://", "")}
              </span>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F3F5F8] px-5 py-2.5 text-xs font-medium text-[#090B0E] transition-colors duration-200 hover:bg-[#38BDF8]"
              >
                <span>Ver repositorio en GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
