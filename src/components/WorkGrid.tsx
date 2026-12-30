"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import type { ProjectCase, ProjectCategory } from "@/types/portfolio";
import { MediaSlot } from "@/components/MediaSlot";
import { CaseDrawer } from "@/components/CaseDrawer";

type CategoryFilter = "All" | ProjectCategory;

const FILTERS: CategoryFilter[] = ["All", "Security", "Systems", "Research"];
const INITIAL_VISIBLE = 2;

export function WorkGrid() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);
  const [selectedCase, setSelectedCase] = useState<ProjectCase | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredProjects.length - visibleProjects.length);

  function handleFilterChange(category: CategoryFilter) {
    setActiveFilter(category);
    setVisibleCount(INITIAL_VISIBLE);
  }

  function handleLoadMore() {
    setVisibleCount((prev) => prev + 2);
  }

  return (
    <section
      id="work"
      className="border-t border-white/10 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Encabezado de sección + filtros */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
              01 // Selected Work
            </p>
            <h2 className="mt-2.5 text-3xl font-medium tracking-[-0.03em] text-[#F3F5F8] sm:text-4xl">
              Casos técnicos y soluciones
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
              Herramientas propias y marcos de investigación desarrollados bajo estándares verificables. Abre cualquier caso para revisar arquitectura, trade-offs y galería.
            </p>
          </div>

          {/* Filtros de categoría */}
          <div
            role="tablist"
            aria-label="Filtrar casos por categoría"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const count =
                filter === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === filter).length;
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter)}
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

        {/* Grid editorial de casos */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project, index) => {
            const isOddLastCard =
              visibleProjects.length % 2 === 1 &&
              index === visibleProjects.length - 1;

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: "easeOut" }}
                className={`group rounded-2xl border border-white/10 bg-[#11151C]/82 backdrop-blur-md transition-colors duration-300 hover:border-white/25 ${
                  isOddLastCard ? "md:col-span-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedCase(project)}
                  className={`flex h-full w-full flex-col p-4 text-left sm:p-5 ${
                    isOddLastCard
                      ? "lg:grid lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-7"
                      : ""
                  }`}
                >
                  {/* Media cover */}
                  <div className="w-full">
                    <MediaSlot
                      src={project.media.coverSrc}
                      label={project.media.coverLabel}
                      aspectRatio="16/9"
                      previewId={project.media.coverPreviewId}
                      className="transition-colors duration-300 group-hover:border-[#38BDF8]/40"
                    />
                  </div>

                  {/* Cuerpo editorial */}
                  <div
                    className={`flex flex-1 flex-col justify-between ${
                      isOddLastCard ? "mt-5 lg:mt-0" : "mt-5"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9AA4B2]">
                        <span className="inline-flex items-center gap-2">
                          <span className="text-[#38BDF8]">{project.category}</span>
                          <span>·</span>
                          <span>{project.year}</span>
                        </span>
                        <span>{project.context}</span>
                      </div>

                      <div className="mt-3 flex items-start justify-between gap-4">
                        <h3 className="text-xl font-medium tracking-[-0.025em] text-[#F3F5F8] transition-colors group-hover:text-[#38BDF8] sm:text-2xl">
                          {project.title}
                        </h3>
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#090B0E]/85 text-[#9AA4B2] transition-all duration-200 group-hover:border-[#38BDF8]/50 group-hover:text-[#38BDF8]">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#9AA4B2]">
                        {project.summary}
                      </p>
                    </div>

                    {/* Métricas clave + stack */}
                    <div className="mt-6 space-y-4 border-t border-white/10 pt-4">
                      <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#9AA4B2]">
                              {metric.label}
                            </dt>
                            <dd className="mt-0.5 font-mono text-xs text-[#F3F5F8]">
                              {metric.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-white/10 bg-[#090B0E]/85 px-2 py-0.5 font-mono text-[10px] text-[#9AA4B2]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="font-mono text-[11px] text-[#38BDF8] opacity-90 group-hover:opacity-100">
                          Abrir caso →
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Barra inferior: contador + Load More */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="font-mono text-xs text-[#9AA4B2]">
            Mostrando{" "}
            <span className="text-[#F3F5F8]">{visibleProjects.length}</span> de{" "}
            <span className="text-[#F3F5F8]">{filteredProjects.length}</span>{" "}
            casos
            {activeFilter !== "All" ? ` en ${activeFilter}` : ""}
          </p>

          {remainingCount > 0 ? (
            <button
              type="button"
              onClick={handleLoadMore}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#11151C]/85 px-6 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-[#F3F5F8] backdrop-blur-md transition-colors duration-200 hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Load More (+{remainingCount})</span>
            </button>
          ) : (
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9AA4B2]">
              Índice completo cargado
            </span>
          )}
        </div>
      </div>

      {/* Drawer lateral con el desglose técnico */}
      <CaseDrawer project={selectedCase} onClose={() => setSelectedCase(null)} />
    </section>
  );
}
