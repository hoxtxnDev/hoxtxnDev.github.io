"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { LABS_CURATION } from "@/data/projects";

export function LabsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(
    LABS_CURATION[0]?.id ?? null
  );

  function toggleRow(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="labs"
      className="border-t border-white/10 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
              04 // Labs &amp; Field Notes
            </p>
            <h2 className="mt-2.5 text-3xl font-medium tracking-[-0.03em] text-[#F3F5F8] sm:text-4xl">
              Curaduría técnica
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
              Decisiones de arquitectura, estándares criptográficos y notas metodológicas extraídas directamente de mis proyectos e investigaciones.
            </p>
          </div>

          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#9AA4B2]">
            {String(LABS_CURATION.length).padStart(2, "0")} notas activas
          </span>
        </div>

        {/* Lista compacta estilo editorial / Good Moves */}
        <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#11151C]/78 px-4 backdrop-blur-md sm:px-6">
          {LABS_CURATION.map((entry) => {
            const isOpen = expandedId === entry.id;

            return (
              <article key={entry.id} className="group">
                <button
                  type="button"
                  onClick={() => toggleRow(entry.id)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-1 gap-3 py-6 text-left transition-colors md:grid-cols-[90px_190px_1fr_auto] md:items-baseline md:gap-6"
                >
                  <span className="font-mono text-xs text-[#9AA4B2]">
                    {entry.index} · {entry.date}
                  </span>

                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#38BDF8]">
                    {entry.tag}
                  </span>

                  <div>
                    <h3 className="text-base font-medium tracking-[-0.015em] text-[#F3F5F8] transition-colors group-hover:text-[#38BDF8] sm:text-lg">
                      {entry.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9AA4B2]">
                      {entry.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 md:justify-end">
                    <span className="font-mono text-[11px] text-[#9AA4B2]">
                      {entry.readingTime}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 text-[#9AA4B2] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#38BDF8]" : ""
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="mb-6 rounded-xl border border-white/10 bg-[#090B0E]/85 p-5 md:ml-[280px]">
                        <p className="text-sm leading-7 text-[#F3F5F8]/85">
                          {entry.detail}
                        </p>
                        {entry.repoUrl && (
                          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5">
                            <span className="font-mono text-[11px] text-[#9AA4B2]">
                              Referencia técnica
                            </span>
                            <a
                              href={entry.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#38BDF8] transition-opacity hover:opacity-80"
                            >
                              <span>{entry.repoLabel ?? "GitHub"}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
