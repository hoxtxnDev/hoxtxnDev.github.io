import Link from "next/link";
import { ArrowRight, BookOpen, Briefcase, FolderGit2, Mail } from "lucide-react";
import { HeroReel } from "@/components/HeroReel";
import { ACHIEVEMENTS, CERTIFICATIONS, HERO_CONTENT, LABS_CURATION, PROJECTS } from "@/data/projects";
import { LAB_VLOG_ENTRIES } from "@/data/labs";

const SECTION_CARDS = [
  {
    href: "/proyectos/",
    index: "01",
    title: "Proyectos",
    metric: `${String(PROJECTS.length).padStart(2, "0")} casos técnicos`,
    description:
      "HXSCAN-RUST v3.0, hoxLock y MTD-HX con desglose de problema, arquitectura, trade-offs y repositorio.",
    icon: FolderGit2,
  },
  {
    href: "/labs/",
    index: "02",
    title: "Labs / Vlog",
    metric: `${String(LAB_VLOG_ENTRIES.length).padStart(2, "0")} labs · ${String(LABS_CURATION.length).padStart(2, "0")} notas`,
    description:
      "Bitácora directa de máquinas HTB, laboratorios de red/SOC y pruebas AppSec resueltas paso a paso.",
    icon: BookOpen,
  },
  {
    href: "/trayectoria/",
    index: "03",
    title: "Trayectoria & Stack",
    metric: `${String(CERTIFICATIONS.length).padStart(2, "0")} certs · ${String(ACHIEVEMENTS.length).padStart(2, "0")} logros`,
    description:
      "Divulgación coordinada ante PDI Chile, formación en Duoc UC, certificaciones activas y herramientas.",
    icon: Briefcase,
  },
  {
    href: "/contacto/",
    index: "04",
    title: "Contacto",
    metric: HERO_CONTENT.contact.email,
    description:
      "Correo directo, GitHub, LinkedIn, Hack The Box (@hoxtxn) y canal formal RFC 9116 (security.txt).",
    icon: Mail,
  },
];

export default function HomePage() {
  const latestLabs = LAB_VLOG_ENTRIES.slice(0, 2);

  return (
    <>
      <HeroReel />

      {/* Directorio editorial por pestañas */}
      <section className="border-t border-white/10 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                Navegación del portafolio
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-[#F3F5F8] sm:text-3xl">
                Explorar por pestaña
              </h2>
            </div>
            <p className="font-mono text-xs text-[#9AA4B2]">
              04 secciones dedicadas
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SECTION_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11151C]/82 p-6 backdrop-blur-md transition-colors duration-200 hover:border-[#38BDF8]/50"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[#38BDF8]">{card.index}</span>
                      <Icon
                        className="h-4 w-4 text-[#9AA4B2] transition-colors group-hover:text-[#38BDF8]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 text-lg font-medium tracking-[-0.02em] text-[#F3F5F8] transition-colors group-hover:text-[#38BDF8]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#9AA4B2]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px]">
                    <span className="truncate text-[#CBD2DC]/80">{card.metric}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-[#38BDF8] transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Adelanto de últimos labs resueltos */}
      <section className="border-t border-white/10 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                Último en Labs / Vlog
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-[#F3F5F8] sm:text-3xl">
                Resoluciones recientes
              </h2>
            </div>

            <Link
              href="/labs/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#38BDF8] transition-opacity hover:opacity-80"
            >
              <span>Ver todos los labs</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {latestLabs.map((entry) => (
              <Link
                key={entry.slug}
                href={`/labs/${entry.slug}/`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11151C]/82 p-6 backdrop-blur-md transition-colors duration-200 hover:border-white/25"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA4B2]">
                    <span className="text-[#38BDF8]">{entry.category}</span>
                    <span>
                      {entry.date} · {entry.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-medium leading-snug text-[#F3F5F8] transition-colors group-hover:text-[#38BDF8]">
                    {entry.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9AA4B2]">
                    {entry.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs">
                  <span className="text-[#9AA4B2]">{entry.platform}</span>
                  <span className="inline-flex items-center gap-1 text-[#38BDF8]">
                    <span>Leer vlog</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
