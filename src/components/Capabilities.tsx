"use client";

import { motion } from "framer-motion";
import { CAPABILITIES } from "@/data/projects";

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="border-t border-white/10 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
            02 // Servicios &amp; Capacidades
          </p>
          <h2 className="mt-2.5 text-3xl font-medium tracking-[-0.03em] text-[#F3F5F8] sm:text-4xl">
            Consultoría informática y ciberseguridad aplicada
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
            Desde evaluación de superficie de ataque y cumplimiento normativo hasta desarrollo de software determinista y soporte SOC.
          </p>
        </div>

        {/* 4 columnas limpias sin barras de porcentaje */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: "easeOut" }}
              className="flex flex-col rounded-2xl border border-white/10 bg-[#11151C]/82 p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs text-[#38BDF8]">
                  {group.index}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9AA4B2]">
                  {group.items.length} ejes
                </span>
              </div>

              <h3 className="mt-5 text-lg font-medium tracking-[-0.02em] text-[#F3F5F8]">
                {group.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9AA4B2]">
                {group.subtitle}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F3F5F8]/85"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38BDF8]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
