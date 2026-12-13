"use client";
import React, { useMemo, useState } from "react";
import { filtros, proyectos } from "@/data/proyectos";
import { FiltroId } from "@/interfaces/proyecto";
import ProyectoCard from "@/components/ui/proyectoCard";

function Proyectos() {
  const [filtroActivo, setFiltroActivo] = useState<FiltroId>("todos");

  const conteo = useMemo(() => {
    const c: Partial<Record<FiltroId, number>> = { todos: proyectos.length };
    proyectos.forEach((p) => p.categorias.forEach((cat) => (c[cat] = (c[cat] ?? 0) + 1)));
    return c;
  }, []);

  const filtrosVisibles = filtros.filter((f) => (conteo[f.id] ?? 0) > 0);

  const proyectosFiltrados = useMemo(() => {
    return proyectos
      .filter((p) => filtroActivo === "todos" || p.categorias.includes(filtroActivo))
      .sort((a, b) => Number(!!b.destacado) - Number(!!a.destacado));
  }, [filtroActivo]);

  return (
    <div>
      {/* Encabezado */}
      <div className="pb-5 mb-8 border-b border-line-strong">
        <h2 className="font-display text-[40px] sm:text-[52px] text-ink">Proyectos</h2>
      </div>

      {/* Filtros */}
      <div className="mb-8">
        <div
          role="tablist"
          aria-label="Filtrar proyectos por categoría"
          className="tabs"
        >
          {filtrosVisibles.map((filtro) => {
            const activo = filtroActivo === filtro.id;
            return (
              <button
                key={filtro.id}
                id={`filtro-${filtro.id}`}
                type="button"
                role="tab"
                aria-selected={activo}
                onClick={() => setFiltroActivo(filtro.id)}
                className={`tab ${activo ? "is-active" : ""}`}
              >
                <span>{filtro.label}</span>
                <span className="font-mono text-[11px] text-muted num">
                  {conteo[filtro.id]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid de 2 columnas */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {proyectosFiltrados.map((proyecto) => (
          <ProyectoCard key={proyecto.id} proyecto={proyecto} />
        ))}
      </div>
    </div>
  );
}

export default Proyectos;
