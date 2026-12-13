"use client";
import React, { useState } from "react";
import Image from "next/image";
import Navegation from "@/components/ui/navegation";
import Typewriter from "@/components/animations/typewrite";
import Linkedin from "@/components/icons/linkedin";
import Github from "@/components/icons/github";
import Proyectos from "@/components/ui/proyectos";

const EMAIL = "eduardovz1881@gmail.com";
const PHONE = "+52 664 219 5487";
const GITHUB_URL = "https://github.com/EduardoVazquez1881";
const LINKEDIN_URL = "https://www.linkedin.com/in/eduardo-vazquez-0aaa5b242/";

const STACK = [
  {
    grupo: "Lenguajes",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "C++", "C#"],
  },
  {
    grupo: "Backend y Frameworks",
    items: [
      "FastAPI",
      "Node.js (Express)",
      "Django",
      "React / Next.js",
      "React Native (Expo)",
      "Electron",
      "Tailwind CSS",
    ],
  },
  {
    grupo: "Datos y DevOps",
    items: [
      "PostgreSQL",
      "SQLite",
      "MySQL",
      "Supabase",
      "Docker / Compose",
      "Linux",
      "Git / GitHub",
    ],
  },
  {
    grupo: "IA Aplicada y LLMs",
    items: ["API de modelos LLM", "Modelos de decisión", "Uso de agentes"],
  },
];

const EXPERIENCIA = [
  {
    puesto: "Colaborador Técnico — Backend e Infraestructura",
    lugar: "Proyecto DFIND · Remoto",
    periodo: "Ene 2026 – May 2026",
    detalle:
      "Documentación de arquitectura y endpoints en Node.js, resolución de incidencias en producción (auth, services, helpers) y estandarización de entornos locales con Docker.",
  },
  {
    puesto: "Desarrollador de Software",
    lugar: "Freelance · Tijuana, B.C.",
    periodo: "Abr 2026 – Jul 2026",
    detalle:
      "Pipeline de extracción y análisis semántico con Gemini 2.5 Flash para compatibilidad de vacantes y generación automatizada de documentos desde JSON validado.",
  },
  {
    puesto: "3er Lugar — Hackathon GDG Tijuana (+30 equipos)",
    lugar: "Plataforma de Movilidad Urbana en Tiempo Real",
    periodo: "Reconocimiento",
    detalle:
      "Plataforma cívica con mapas interactivos, rastreo GPS y clasificación asistida por IA para reportes de obstáculos y rutas accesibles.",
  },
];

const Page = () => {
  const [copiado, setCopiado] = useState(false);

  const descargarCV = () => {
    const link = document.createElement("a");
    link.href = "/pdf/cv.pdf";
    link.download = "Eduardo_Vazquez_CV.pdf";
    link.click();
  };

  const copiarCorreo = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navegation />

      <main className="max-w-6xl mx-auto px-6">
        {/* ============ INICIO ============ */}
        <section
          id="inicio"
          className="min-h-[calc(100svh-4rem)] flex items-center py-12 scroll-mt-16 snap-start"
        >
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
            <div className="md:col-span-7 flex flex-col">
              <h1 className="font-display text-[40px] sm:text-[50px] lg:text-[58px] text-ink">
                Eduardo Vazquez<span className="text-accent">.</span>
              </h1>

              <Typewriter
                text="Desarrollador Backend & Full-Stack"
                speed={85}
                as="p"
                className="mt-6 text-[18px] sm:text-[20px] font-semibold text-ink min-h-[1.6em] flex items-center"
              />

              <p className="mt-7 max-w-xl text-[16px] leading-relaxed text-ink-2">
                Ingeniero en Sistemas Computacionales con especialidad en Desarrollo de Software.
                Enfocado en arquitectura backend, persistencia de datos y aplicaciones web, móviles
                y de escritorio.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <button type="button" onClick={descargarCV} className="btn btn-primary">
                  Descargar CV
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16" />
                  </svg>
                </button>
                <a href="#proyectos" className="btn btn-outline">
                  Ver proyectos
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost px-3"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Github size={18} />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost px-3"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={18} />
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Retrato editorial rectangular */}
            <div className="md:col-span-5 md:pl-4">
              <div className="panel overflow-hidden max-w-sm md:max-w-none mx-auto">
                <div className="relative aspect-[4/5] w-full bg-surface-2">
                  <Image
                    src="/image/image.png"
                    alt="Retrato de Eduardo Vazquez"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ STACK ============ */}
        <section
          id="stack"
          className="min-h-[calc(100svh-4rem)] flex flex-col justify-center py-12 scroll-mt-16 snap-start"
        >
          <div className="pb-5 mb-8 border-b border-line-strong">
            <h2 className="font-display text-[40px] sm:text-[52px] text-ink">Stack técnico</h2>
          </div>

          <div className="panel grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line">
            {STACK.map((col) => (
              <div key={col.grupo} className="p-6">
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink mb-4">
                  {col.grupo}
                </h3>
                <ul className="space-y-2">
                  {col.items.map((item) => (
                    <li key={item} className="text-[14px] text-ink-2 flex items-center gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-muted shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ============ PROYECTOS ============ */}
        <section
          id="proyectos"
          className="min-h-[calc(100svh-4rem)] py-12 scroll-mt-16 snap-start"
        >
          <Proyectos />
        </section>

        {/* ============ SOBRE MÍ ============ */}
        <section
          id="sobre-mi"
          className="min-h-[calc(100svh-4rem)] flex flex-col justify-center py-12 scroll-mt-16 snap-start"
        >
          <div className="pb-5 mb-8 border-b border-line-strong">
            <h2 className="font-display text-[40px] sm:text-[52px] text-ink">Sobre mí</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <p className="text-[20px] sm:text-[22px] font-semibold text-ink leading-snug tracking-[-0.01em]">
                  Diseño arquitectura, persistencia de datos y software completo listo para
                  producción.
                </p>
                <p className="mt-4 text-ink-2 leading-relaxed">
                  Experiencia práctica en desarrollo backend, full stack y móvil, desde APIs y
                  contenedores Docker hasta aplicaciones de escritorio, automatización con LLMs y
                  compiladores en C++.
                </p>
              </div>

              <div className="panel p-5">
                <p className="eyebrow mb-2">Educación</p>
                <p className="text-[15px] font-semibold text-ink">
                  Instituto Tecnológico de Tijuana (ITT)
                </p>
                <p className="mt-1 text-[13.5px] text-ink-2">
                  Ingeniería en Sistemas Computacionales · Especialidad en Desarrollo de Software
                </p>
                <p className="mt-2 font-mono text-[11.5px] text-muted">2021 – 2026</p>
              </div>
            </div>

            <div className="lg:col-span-7 panel divide-y divide-line">
              {EXPERIENCIA.map((exp) => (
                <div key={exp.puesto} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15.5px] font-semibold text-ink">{exp.puesto}</h3>
                    <span className="font-mono text-[11.5px] text-muted">{exp.periodo}</span>
                  </div>
                  <p className="mt-0.5 text-[13px] font-medium text-accent">{exp.lugar}</p>
                  <p className="mt-2 text-[14px] text-ink-2 leading-relaxed">{exp.detalle}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CONTACTO ============ */}
        <section
          id="contacto"
          className="min-h-[calc(100svh-8.5rem)] flex flex-col justify-center py-12 scroll-mt-16 snap-start"
        >
          <div className="pb-5 mb-8 border-b border-line-strong">
            <h2 className="font-display text-[40px] sm:text-[52px] text-ink">Contacto</h2>
          </div>

          <div className="panel p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-4">
              <div>
                <p className="eyebrow mb-2">Correo electrónico</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="font-mono text-[18px] sm:text-[22px] font-semibold text-ink hover:text-accent transition-colors"
                  >
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={copiarCorreo}
                    className="btn btn-outline btn-sm font-mono text-[11.5px]"
                  >
                    {copiado ? "Copiado" : "Copiar"}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[13px] text-ink-2">
                <span>Tijuana, B.C., México</span>
                <a href="tel:+526642195487" className="hover:text-ink transition-colors">
                  {PHONE}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <Github size={16} />
                GitHub
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <button type="button" onClick={descargarCV} className="btn btn-primary">
                Descargar CV
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-line mt-8">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11.5px] text-muted">
          <span>© {new Date().getFullYear()} Eduardo Vazquez</span>
          <a href="#inicio" className="hover:text-ink transition-colors">
            Volver arriba ↑
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Page;
