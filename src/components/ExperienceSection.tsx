"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, ShieldCheck, Trophy } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
} from "@/data/projects";
import type { CertificationStatus } from "@/types/portfolio";

function statusStyle(status: CertificationStatus): string {
  switch (status) {
    case "Vigente":
    case "Completado":
      return "border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]";
    case "En curso":
      return "border-white/25 bg-white/10 text-[#F3F5F8]";
    case "En preparación":
      return "border-white/10 bg-[#090B0E]/80 text-[#9AA4B2]";
  }
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-white/10 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
            03 // Trayectoria, Certificaciones &amp; Logros
          </p>
          <h2 className="mt-2.5 text-3xl font-medium tracking-[-0.03em] text-[#F3F5F8] sm:text-4xl">
            Respaldo técnico y formación verificable
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
            Experiencia en investigación coordinada con organismos institucionales, certificaciones activas en ciberseguridad y participación competitiva a nivel nacional.
          </p>
        </div>

        {/* Experiencia principal + Formación */}
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          {/* Columna izquierda: Experiencia */}
          <div className="space-y-5">
            {EXPERIENCES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: "easeOut" }}
                className="rounded-2xl border border-white/10 bg-[#11151C]/82 p-6 backdrop-blur-md sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <span className="inline-flex items-center gap-2 text-[#38BDF8]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.scope}
                  </span>
                  <span className="text-[#9AA4B2]">{item.period}</span>
                </div>

                <h3 className="mt-5 text-lg font-medium tracking-[-0.02em] text-[#F3F5F8] sm:text-xl">
                  {item.role}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#9AA4B2]">
                  {item.organization}
                </p>

                <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD2DC]/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38BDF8]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}

            {/* Formación académica e idiomas */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: 0.12, ease: "easeOut" }}
              className="rounded-2xl border border-white/10 bg-[#11151C]/82 p-6 backdrop-blur-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5 font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className="inline-flex items-center gap-2 text-[#38BDF8]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  Formación &amp; Idiomas
                </span>
                <span className="text-[#9AA4B2]">{EDUCATION.period}</span>
              </div>

              <h3 className="mt-4 text-base font-medium text-[#F3F5F8] sm:text-lg">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#9AA4B2]">
                {EDUCATION.institution} · {EDUCATION.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">
                {EDUCATION.focus}
              </p>
              <p className="mt-4 border-t border-white/10 pt-3.5 font-mono text-xs text-[#F3F5F8]">
                {EDUCATION.languages}
              </p>
            </motion.div>
          </div>

          {/* Columna derecha: Certificaciones */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col rounded-2xl border border-white/10 bg-[#11151C]/82 p-6 backdrop-blur-md sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-[0.12em]">
              <span className="inline-flex items-center gap-2 text-[#38BDF8]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Certificaciones &amp; Ruta
              </span>
              <span className="text-[#9AA4B2]">
                {String(CERTIFICATIONS.length).padStart(2, "0")} registros
              </span>
            </div>

            <ul className="mt-2 divide-y divide-white/10">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.id} className="py-4 first:pt-3 last:pb-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="max-w-[78%] text-sm font-medium leading-snug text-[#F3F5F8]">
                      {cert.name}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${statusStyle(
                        cert.status
                      )}`}
                    >
                      {cert.status}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#9AA4B2]">
                    <span>{cert.issuer}</span>
                    <span>{cert.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Competencias Nacionales y CTF */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#11151C]/82 p-6 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-[0.12em]">
            <span className="inline-flex items-center gap-2 text-[#38BDF8]">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              Competencias Nacionales &amp; CTF
            </span>
            <span className="text-[#9AA4B2]">Temporada 2026</span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.id}
                className="rounded-xl border border-white/10 bg-[#090B0E]/75 p-4"
              >
                <p className="font-mono text-sm font-medium text-[#38BDF8]">
                  {ach.rank}
                </p>
                <h3 className="mt-1.5 text-sm font-medium text-[#F3F5F8]">
                  {ach.event}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9AA4B2]">
                  {ach.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
