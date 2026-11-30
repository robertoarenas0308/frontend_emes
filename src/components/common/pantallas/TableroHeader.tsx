'use client';

import { TableroResumen } from '@/types';

interface TableroHeaderProps {
  titulo: string;
  fechaFormateada: string;
  resumen: TableroResumen;
}

export function TableroHeader({
  titulo,
  fechaFormateada,
  resumen,
}: TableroHeaderProps) {
  return (
    <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-4 sm:pb-5">
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground uppercase">
          {titulo}
        </h1>
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground">
          <span className="capitalize">{fechaFormateada}</span>
          {resumen.cateringHoy > 0 && (
            <span className="inline-flex items-center rounded-md border border-badge-catering-border bg-badge-catering px-2 py-0.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-badge-catering-foreground">
              HAY CATERING HOY
            </span>
          )}
        </div>
      </div>

      {/* Barra de progreso global */}
      <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto sm:min-w-[240px] lg:min-w-[280px]">
        <span className="text-xs sm:text-sm font-medium text-muted-foreground tabular-nums shrink-0">
          {resumen.completadas}/{resumen.totalTareas}
        </span>

        <div className="h-2 sm:h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-success transition-all duration-500"
            style={{ width: `${resumen.porcentaje}%` }}
          />
        </div>

        <span className="text-base sm:text-lg lg:text-xl font-bold text-foreground tabular-nums shrink-0">
          {resumen.porcentaje}%
        </span>
      </div>
    </section>
  );
}
