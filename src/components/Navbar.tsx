"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { HERO_CONTENT } from "@/data/projects";

const NAV_TABS = [
  { label: "Inicio", href: "/" },
  { label: "Proyectos", href: "/proyectos/" },
  { label: "Labs / Vlog", href: "/labs/" },
  { label: "Trayectoria", href: "/trayectoria/" },
  { label: "Contacto", href: "/contacto/" },
];

function isTabActive(pathname: string, href: string): boolean {
  const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (href === "/") return normalizedPath === "/";
  return normalizedPath.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090B0E]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Identidad */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-[-0.02em] text-[#F3F5F8]"
        >
          <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.65)] transition-transform duration-200 group-hover:scale-110" />
          <span>{HERO_CONTENT.handle}</span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-[#9AA4B2] lg:inline">
            / Horacio Navarrete
          </span>
        </Link>

        {/* Navegación por pestañas desktop */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-1.5 md:flex">
          {NAV_TABS.map((item) => {
            const active = isTabActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200 ${
                  active
                    ? "bg-white/[0.08] font-medium text-[#F3F5F8]"
                    : "text-[#9AA4B2] hover:text-[#F3F5F8]"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {active && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]"
                    />
                  )}
                  {item.label}
                </span>
              </Link>
            );
          })}

          <a
            href={HERO_CONTENT.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#11151C]/85 px-3.5 py-1.5 font-mono text-xs text-[#F3F5F8] transition-colors duration-200 hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Toggle móvil */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#11151C]/85 text-[#F3F5F8] transition-colors hover:border-white/30 md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Menú móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            aria-label="Navegación móvil"
            className="overflow-hidden border-t border-white/10 bg-[#090B0E]/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
              {NAV_TABS.map((item) => {
                const active = isTabActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      active
                        ? "bg-[#11151C] font-medium text-[#F3F5F8]"
                        : "text-[#9AA4B2] hover:bg-[#11151C]/70 hover:text-[#F3F5F8]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                    )}
                  </Link>
                );
              })}

              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href={HERO_CONTENT.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-between rounded-lg border border-white/10 bg-[#11151C] px-3 py-2.5 font-mono text-xs text-[#F3F5F8]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                </a>
                <a
                  href={HERO_CONTENT.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-between rounded-lg border border-white/10 bg-[#11151C] px-3 py-2.5 font-mono text-xs text-[#F3F5F8]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
