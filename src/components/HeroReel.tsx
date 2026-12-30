"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { HERO_CONTENT } from "@/data/projects";
import { MediaSlot } from "@/components/MediaSlot";

const REEL_TOTAL_SECONDS = 84; // 01:24
const CHAPTER_SECONDS = [0, 32, 58];

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function HeroReel() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasRealMedia = Boolean(HERO_CONTENT.reel.src);

  useEffect(() => {
    if (!isPlaying || hasRealMedia) return;

    const timer = window.setInterval(() => {
      setElapsed((prev) => (prev + 1 >= REEL_TOTAL_SECONDS ? 0 : prev + 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying, hasRealMedia]);

  function handleTogglePlay() {
    if (hasRealMedia && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    setIsPlaying((prev) => !prev);
  }

  function handleJumpToChapter(index: number) {
    const targetSec = CHAPTER_SECONDS[index] ?? 0;
    if (hasRealMedia && videoRef.current) {
      videoRef.current.currentTime = targetSec;
      void videoRef.current.play();
      setIsPlaying(true);
      return;
    }
    setElapsed(targetSec);
    setIsPlaying(true);
  }

  const activeChapterIndex =
    elapsed >= CHAPTER_SECONDS[2] ? 2 : elapsed >= CHAPTER_SECONDS[1] ? 1 : 0;
  const activeChapter = HERO_CONTENT.reel.chapters[activeChapterIndex];
  const progressPercent = Math.min(100, (elapsed / REEL_TOTAL_SECONDS) * 100);

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 md:pb-24"
    >
      {/* Fila editorial de telemetría */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9AA4B2]"
      >
        <span className="inline-flex items-center gap-2 text-[#F3F5F8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
          {HERO_CONTENT.roleTag}
        </span>
        <span>{HERO_CONTENT.location}</span>
      </motion.div>

      {/* Titular editorial */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.06, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
          {HERO_CONTENT.fullName} · @{HERO_CONTENT.handle}
        </p>
        <h1 className="text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-[#F3F5F8] sm:text-6xl lg:text-[4.25rem]">
          {HERO_CONTENT.headline}{" "}
          <span className="text-[#CBD2DC]/75">{HERO_CONTENT.headlineAccent}</span>
        </h1>
      </motion.div>

      {/* Bajada + CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.14, ease: "easeOut" }}
        className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <p className="max-w-2xl text-base leading-relaxed text-[#CBD2DC]/85 sm:text-lg">
          {HERO_CONTENT.subheadline}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={HERO_CONTENT.primaryCta.href}
            className="inline-flex items-center gap-2 rounded-full bg-[#F3F5F8] px-5 py-2.5 text-sm font-medium text-[#090B0E] transition-colors duration-200 hover:bg-[#38BDF8]"
          >
            <span>{HERO_CONTENT.primaryCta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={HERO_CONTENT.secondaryCta.href}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#11151C]/80 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[#F3F5F8] backdrop-blur-md transition-colors duration-200 hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
          >
            <span>{HERO_CONTENT.secondaryCta.label}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
          </Link>
        </div>
      </motion.div>

      {/* Banda de hitos verificables */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
        className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {HERO_CONTENT.proof.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/10 bg-[#11151C]/78 p-4 backdrop-blur-md"
          >
            <p className="font-mono text-lg font-medium tracking-[-0.02em] text-[#F3F5F8]">
              {item.value}
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
              {item.label}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#9AA4B2]">
              {item.detail}
            </p>
          </div>
        ))}
      </motion.div>

      {/* Bloque Showreel estilo editorial */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.24, ease: "easeOut" }}
        className="mt-10 rounded-2xl border border-white/12 bg-[#11151C]/82 p-2.5 backdrop-blur-md sm:mt-12 sm:p-3.5"
      >
        <div className="relative">
          <MediaSlot
            src={HERO_CONTENT.reel.src}
            label={activeChapter?.slideLabel ?? HERO_CONTENT.reel.label}
            aspectRatio="16/9"
            isPlaying={isPlaying}
            videoRef={videoRef}
            previewId={activeChapter?.previewId ?? "hxscan-cover"}
          />

          {/* Control flotante Play / Pause */}
          <div className="absolute bottom-3.5 left-3.5 right-3.5 z-20 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-pressed={isPlaying}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#090B0E]/90 px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-[#F3F5F8] backdrop-blur-md transition-all duration-200 hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              )}
              <span>{isPlaying ? "Pause Reel" : "Play Reel"}</span>
            </button>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#090B0E]/85 px-3.5 py-1.5 font-mono text-[11px] text-[#9AA4B2] backdrop-blur-md">
              <span className="text-[#F3F5F8]">{formatTime(elapsed)}</span>
              <span>/</span>
              <span>{HERO_CONTENT.reel.duration}</span>
            </div>
          </div>

          {/* Barra de progreso del showreel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 overflow-hidden rounded-b-lg bg-white/10"
          >
            <div
              className="h-full bg-[#38BDF8] transition-[width] duration-500 ease-linear"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Capítulos interactivos y pie técnico del showreel */}
        <div className="mt-3 grid gap-3 border-t border-white/10 px-1.5 pt-3.5 lg:grid-cols-[1.1fr_1.9fr] lg:items-center">
          <p className="text-xs leading-relaxed text-[#9AA4B2]">
            {HERO_CONTENT.reel.caption}
          </p>

          <div className="grid gap-2 sm:grid-cols-3">
            {HERO_CONTENT.reel.chapters.map((chapter, idx) => {
              const isCurrent = activeChapterIndex === idx;
              return (
                <button
                  key={chapter.time}
                  type="button"
                  onClick={() => handleJumpToChapter(idx)}
                  className={`flex flex-col items-start rounded-lg border px-3 py-2 text-left transition-colors duration-200 ${
                    isCurrent
                      ? "border-[#38BDF8]/50 bg-[#090B0E]/95 text-[#F3F5F8]"
                      : "border-white/10 bg-[#090B0E]/60 text-[#9AA4B2] hover:border-white/25 hover:text-[#F3F5F8]"
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
                    {chapter.time}
                  </span>
                  <span className="mt-0.5 line-clamp-1 text-xs font-medium">
                    {chapter.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
