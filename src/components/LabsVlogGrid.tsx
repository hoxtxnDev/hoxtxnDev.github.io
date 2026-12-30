"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Terminal } from "lucide-react";
import { LAB_VLOG_ENTRIES } from "@/data/labs";
import type { LabVlogCategory, LabVlogStatus } from "@/types/portfolio";
import { MediaSlot } from "@/components/MediaSlot";

type VlogFilter = "Todos" | LabVlogCategory;

function statusBadgeStyle(status: LabVlogStatus): string {
  switch (status) {
    case "Resuelto":
      return "border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]";
    case "En análisis":
      return "border-white/25 bg-white/10 text-[#F3F5F8]";
    case "Nota técnica":
      return "border-white/10 bg-[#090B0E]/80 text-[#9AA4B2]";
  }
}

export function LabsVlogGrid() {
  const [activeCategory, setActiveCategory] = useState<VlogFilter>("Todos");

  const availableFilters = useMemo<VlogFilter[]>(() => {
    const categories = Array.from(
      new Set(LAB_VLOG_ENTRIES.map((entry) => entry.category))
    );
    return ["Todos", ...categories];
  }, []);

  const filteredEntries = useMemo(() => {
    if (activeCategory === "Todos") return LAB_VLOG_ENTRIES;
    return LAB_VLOG_ENTRIES.filter((entry) => entry.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-18 md:pb-20">
      {/* Cabecera del Vlog */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Labs &amp; Bitácora Técnica</span>
          </p>
          <h1 className="mt-2.5 text-3xl font-medium tracking-[-0.03em] text-[#F3F5F8] sm:text-5xl">
            Laboratorios resueltos paso a paso
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
            Registro directo de máquinas, laboratorios propios y pruebas técnicas: qué encontré, cómo lo abordé, qué caminos descarté y qué aprendí en cada caso.
          </p>
        </div>

        {/* Filtros por categoría */}
        <div
          role="tablist"
          aria-label="Filtrar laboratorios por categoría"
          className="flex flex-wrap gap-2"
        >
          {availableFilters.map((filter) => {
            const count =
              filter === "Todos"
                ? LAB_VLOG_ENTRIES.length
                : LAB_VLOG_ENTRIES.filter((e) => e.category === filter).length;
            const isActive = activeCategory === filter;

            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(filter)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs backdrop-blur-md transition-colors duration-200 ${
                  isActive
                    ? "border-[#F3F5F8] bg-[#F3F5F8] text-[#090B0E]"
                    : "border-white/10 bg-[#11151C]/80 text-[#9AA4B2] hover:border-white/25 hover:text-[#F3F5F8]"
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`text-[10px] ${
                    isActive ? "text-[#090B0E]/70" : "text-[#9AA4B2]/70"
                  }`}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Feed de entradas estilo vlog editorial */}
      <div className="mt-10 space-y-6">
        {filteredEntries.map((entry, idx) => (
          <motion.article
            key={entry.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.05, ease: "easeOut" }}
            className="group rounded-2xl border border-white/10 bg-[#11151C]/82 p-4 backdrop-blur-md transition-colors duration-300 hover:border-white/25 sm:p-5"
          >
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.25fr] lg:items-center">
              <Link href={`/labs/${entry.slug}/`} className="block">
                <MediaSlot
                  src={entry.coverSrc}
                  label={entry.coverLabel}
                  aspectRatio="16/9"
                  previewId={entry.previewId}
                  className="transition-colors duration-300 group-hover:border-[#38BDF8]/40"
                />
              </Link>

              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.11em] text-[#9AA4B2]">
                    <span className="inline-flex items-center gap-2">
                      <span className="text-[#38BDF8]">{entry.category}</span>
                      <span>·</span>
                      <span>{entry.date}</span>
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] ${statusBadgeStyle(
                        entry.status
                      )}`}
                    >
                      {entry.status}
                    </span>
                  </div>

                  <Link href={`/labs/${entry.slug}/`} className="mt-3 block">
                    <h2 className="text-xl font-medium leading-snug tracking-[-0.025em] text-[#F3F5F8] transition-colors group-hover:text-[#38BDF8] sm:text-2xl">
                      {entry.title}
                    </h2>
                  </Link>

                  <p className="mt-2 font-mono text-xs text-[#9AA4B2]">
                    {entry.platform} · {entry.target}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#CBD2DC]/85">
                    {entry.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {entry.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/10 bg-[#090B0E]/85 px-2 py-0.5 font-mono text-[10px] text-[#9AA4B2]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9AA4B2]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {entry.readingTime}
                    </span>
                    <Link
                      href={`/labs/${entry.slug}/`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#38BDF8] transition-opacity hover:opacity-80"
                    >
                      <span>Leer resolución</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
