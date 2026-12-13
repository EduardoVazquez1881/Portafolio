"use client";
import React, { useEffect, useState } from "react";
import { links } from "@/data/linkNavegation";
import { LinkNavigation } from "@/interfaces/linkNavegation";

export const Navegation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeHref, setActiveHref] = useState<string>("#inicio");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "dark" : "light");
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.replace(/^#/, ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-bg/95 border-b border-line">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <a href="#inicio" className="select-none">
          <span className="font-display text-[24px] text-ink tracking-tight">EV</span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
          {links.map((link: LinkNavigation) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative px-3 py-1.5 rounded text-[13.5px] transition-colors ${
                  isActive
                    ? "text-ink font-semibold"
                    : "text-ink-2 font-medium hover:text-ink hover:bg-surface-2"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-3 right-3 -bottom-[1px] h-[2px] bg-accent rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="btn btn-outline btn-sm w-8 h-8 p-0"
            aria-label={theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
            title={theme === "dark" ? "Tema claro" : "Tema oscuro"}
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: theme === "dark" ? "#f2f0eb" : "#1b1a17" }}
            />
          </button>

          <button
            type="button"
            className="md:hidden btn btn-outline btn-sm px-2.5"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {isOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          className="md:hidden border-t border-line bg-surface px-6 py-4 flex flex-col gap-1"
          aria-label="Navegación móvil"
        >
          {links.map((link: LinkNavigation) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                aria-current={isActive ? "location" : undefined}
                className={`flex items-center justify-between py-2.5 px-2 rounded text-[14px] transition-colors ${
                  isActive
                    ? "text-ink font-semibold bg-surface-2"
                    : "text-ink-2 font-medium hover:text-ink hover:bg-surface-2"
                }`}
              >
                <span>{link.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Navegation;
