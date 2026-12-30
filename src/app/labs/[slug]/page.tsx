import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Compass, XCircle } from "lucide-react";
import { LAB_VLOG_ENTRIES } from "@/data/labs";
import { MediaSlot } from "@/components/MediaSlot";

interface LabDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return LAB_VLOG_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: LabDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = LAB_VLOG_ENTRIES.find((item) => item.slug === slug);

  if (!entry) {
    return { title: "Laboratorio no encontrado" };
  }

  return {
    title: entry.title,
    description: entry.summary,
  };
}

export default async function LabDetailPage({ params }: LabDetailPageProps) {
  const { slug } = await params;
  const entry = LAB_VLOG_ENTRIES.find((item) => item.slug === slug);

  if (!entry) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-18">
      {/* Navegación de regreso */}
      <Link
        href="/labs/"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#9AA4B2] transition-colors hover:text-[#38BDF8]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Volver a Labs / Vlog</span>
      </Link>

      {/* Cabecera editorial del lab */}
      <header className="mt-6 border-b border-white/10 pb-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9AA4B2]">
          <span className="text-[#38BDF8]">{entry.category}</span>
          <span>·</span>
          <span>{entry.date}</span>
          <span>·</span>
          <span>{entry.platform}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {entry.readingTime}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#F3F5F8] sm:text-4xl">
          {entry.title}
        </h1>

        <p className="mt-3 font-mono text-xs text-[#9AA4B2]">
          Entorno: {entry.target} · Estado: {entry.status}
        </p>

        <p className="mt-4 text-base leading-relaxed text-[#CBD2DC]/90">
          {entry.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-white/10 bg-[#11151C]/85 px-2.5 py-0.5 font-mono text-[11px] text-[#9AA4B2]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      {/* Portada / captura del laboratorio */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-[#11151C]/82 p-3 backdrop-blur-md">
        <MediaSlot
          src={entry.coverSrc}
          label={entry.coverLabel}
          aspectRatio="16/9"
          previewId={entry.previewId}
        />
      </div>

      {/* Objetivo */}
      <section className="mt-8 rounded-2xl border border-white/10 bg-[#11151C]/82 p-6 backdrop-blur-md">
        <h2 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>Contexto y objetivo</span>
        </h2>
        <p className="mt-3 text-sm leading-7 text-[#CBD2DC]/90 sm:text-base">
          {entry.objective}
        </p>
      </section>

      {/* Resolución paso a paso */}
      <section className="mt-10 space-y-6">
        <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
          Cómo lo resolví — Paso a paso
        </h2>

        {entry.steps.map((step) => (
          <div
            key={step.phase}
            className="rounded-2xl border border-white/10 bg-[#11151C]/82 p-6 backdrop-blur-md"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
              {step.phase}
            </p>
            <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-[#F3F5F8] sm:text-xl">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#CBD2DC]/90">
              {step.notes}
            </p>

            {step.snippet && (
              <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#090B0E]/95">
                {step.snippetLabel && (
                  <div className="border-b border-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9AA4B2]">
                    {step.snippetLabel}
                  </div>
                )}
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-[#F3F5F8]/90">
                  <code>{step.snippet}</code>
                </pre>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Caminos descartados + Aprendizajes */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-[#11151C]/82 p-6 backdrop-blur-md">
          <h2 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#9AA4B2]">
            <XCircle className="h-4 w-4 text-[#9AA4B2]" aria-hidden="true" />
            <span>Qué descarté en el camino</span>
          </h2>
          <ul className="mt-4 space-y-3">
            {entry.deadEnds.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9AA4B2]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#11151C]/82 p-6 backdrop-blur-md">
          <h2 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
            <CheckCircle2 className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            <span>Aprendizajes y mitigación</span>
          </h2>
          <ul className="mt-4 space-y-3">
            {entry.takeaways.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F3F5F8]/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38BDF8]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Pie del artículo */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs">
        <Link
          href="/labs/"
          className="inline-flex items-center gap-2 text-[#9AA4B2] transition-colors hover:text-[#38BDF8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Todos los laboratorios</span>
        </Link>
        <Link
          href="/proyectos/"
          className="inline-flex items-center gap-2 text-[#38BDF8] transition-opacity hover:opacity-80"
        >
          <span>Explorar proyectos</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
