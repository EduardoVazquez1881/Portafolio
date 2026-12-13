"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Github from "@/components/icons/github";
import { Proyecto } from "@/interfaces/proyecto";

interface ProyectoCardProps {
  proyecto: Proyecto;
}

const ProyectoCard = ({ proyecto }: ProyectoCardProps) => {
  const {
    titulo,
    descripcion,
    tecnologias,
    imagenes = [],
    ajusteImagen,
    repositorio,
    demo,
  } = proyecto;

  const esContain = ajusteImagen === "contain";
  const [indice, setIndice] = useState(0);
  const [visorAbierto, setVisorAbierto] = useState(false);
  const hayVarias = imagenes.length > 1;

  const cambiarImagen = (e: React.MouseEvent, paso: number) => {
    e.preventDefault();
    e.stopPropagation();
    setIndice((i) => (i + paso + imagenes.length) % imagenes.length);
  };

  useEffect(() => {
    if (!visorAbierto) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setVisorAbierto(false);
      if (hayVarias && ev.key === "ArrowRight") {
        setIndice((i) => (i + 1) % imagenes.length);
      }
      if (hayVarias && ev.key === "ArrowLeft") {
        setIndice((i) => (i - 1 + imagenes.length) % imagenes.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visorAbierto, hayVarias, imagenes.length]);

  return (
    <>
      <article className="panel h-full flex flex-col overflow-hidden transition-colors hover:border-ink-2">
        {/* Portada / Capturas */}
        <div
          onClick={() => imagenes.length > 0 && setVisorAbierto(true)}
          className={`relative aspect-[16/10] w-full overflow-hidden bg-surface-2 border-b border-line ${
            imagenes.length > 0 ? "cursor-zoom-in" : ""
          }`}
        >
          {imagenes.length > 0 ? (
            <>
              <Image
                key={imagenes[indice]}
                src={imagenes[indice]}
                alt={`Captura ${indice + 1} del proyecto ${titulo}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={esContain ? "object-contain p-3" : "object-cover object-top"}
              />

              {/* Controles de carrusel */}
              <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1">
                {hayVarias && (
                  <>
                    <button
                      type="button"
                      aria-label="Imagen anterior"
                      onClick={(e) => cambiarImagen(e, -1)}
                      className="h-7 w-7 flex items-center justify-center rounded bg-ink/85 text-bg hover:bg-ink transition-colors cursor-pointer"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                    <span className="h-7 px-2 flex items-center rounded bg-ink/85 text-bg font-mono text-[11px] num select-none">
                      {indice + 1}/{imagenes.length}
                    </span>
                    <button
                      type="button"
                      aria-label="Imagen siguiente"
                      onClick={(e) => cambiarImagen(e, 1)}
                      className="h-7 w-7 flex items-center justify-center rounded bg-ink/85 text-bg hover:bg-ink transition-colors cursor-pointer"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Ampliar captura"
                  onClick={(e) => {
                    e.stopPropagation();
                    setVisorAbierto(true);
                  }}
                  className="h-7 px-2 flex items-center rounded bg-ink/85 text-bg hover:bg-ink font-mono text-[10.5px] uppercase tracking-[0.06em] transition-colors cursor-pointer"
                >
                  Ampliar
                </button>
              </div>
            </>
          ) : (
            <div className="absolute inset-0 p-6 flex flex-col justify-center bg-surface-2">
              <p className="font-display text-[36px] sm:text-[42px] text-ink/90 leading-[0.95]">
                {titulo}
              </p>
              <p className="mt-2 font-mono text-[12px] text-ink-2">
                {tecnologias.join(" / ")}
              </p>
            </div>
          )}
        </div>

        {/* Contenido */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-[20px] font-bold text-ink tracking-[-0.01em] leading-snug">
            {titulo}
          </h3>

          <p className="mt-2.5 text-[14px] leading-relaxed text-ink-2">
            {descripcion}
          </p>

          <ul className="mt-5 mb-5 flex flex-wrap gap-1.5" aria-label="Tecnologías">
            {tecnologias.map((tec) => (
              <li key={tec} className="tech-tag">
                {tec}
              </li>
            ))}
          </ul>

          {(repositorio || demo) && (
            <div className="mt-auto pt-4 flex flex-wrap items-center gap-2.5 border-t border-line/70">
              {repositorio && (
                <a
                  href={repositorio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <Github size={15} />
                  Código
                </a>
              )}
              {demo && (
                <a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Ver demo
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
              )}
            </div>
          )}
        </div>
      </article>

      {/* Visor ampliado (Lightbox) */}
      {visorAbierto && imagenes.length > 0 && (
        <div
          onClick={() => setVisorAbierto(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Capturas de ${titulo}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0c0b]/92 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[84vh] flex flex-col"
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/15 text-[#ecebe5]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-semibold text-sm sm:text-base truncate">{titulo}</span>
                {hayVarias && (
                  <span className="font-mono text-xs text-white/60 num">
                    {indice + 1} / {imagenes.length}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {hayVarias && (
                  <>
                    <button
                      type="button"
                      aria-label="Imagen anterior"
                      onClick={(e) => cambiarImagen(e, -1)}
                      className="h-8 w-8 flex items-center justify-center rounded border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Imagen siguiente"
                      onClick={(e) => cambiarImagen(e, 1)}
                      className="h-8 w-8 flex items-center justify-center rounded border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Cerrar vista ampliada"
                  onClick={() => setVisorAbierto(false)}
                  className="h-8 px-3 rounded border border-white/20 font-mono text-xs text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  ESC
                </button>
              </div>
            </div>

            <div className="relative flex-1 mt-4 rounded border border-white/15 bg-black/50 overflow-hidden">
              <Image
                src={imagenes[indice]}
                alt={`Captura ampliada ${indice + 1} de ${titulo}`}
                fill
                sizes="100vw"
                className="object-contain p-3"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProyectoCard;
