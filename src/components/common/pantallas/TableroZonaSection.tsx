'use client';

import dayjs from 'dayjs';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TareaZonaItem, ZonaTablero } from '@/types';

interface TableroZonaSectionProps {
  zona: ZonaTablero;
  onSelectTarea?: (tarea: TareaZonaItem) => void;
}

export function TareaFila({
  tarea,
  completada = false,
  esCompartida = false,
  onSelect,
}: {
  tarea: TareaZonaItem;
  completada?: boolean;
  esCompartida?: boolean;
  onSelect?: (tarea: TareaZonaItem) => void;
}) {
  const horaLimiteTexto = tarea.horaLimite
    ? dayjs(tarea.horaLimite).format('h:mm A')
    : null;

  const ejecutadaTexto = tarea.ejecutadaEn
    ? dayjs(tarea.ejecutadaEn).format('h:mm A')
    : null;

  if (completada) {
    return (
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between rounded-lg border border-border border-l-4 border-l-success bg-card/70 px-3.5 py-2.5 sm:px-4 sm:py-3 opacity-85">
        <div className="flex items-start sm:items-center gap-3">
          <span className="mt-0.5 sm:mt-0 flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full bg-success-surface border border-success-border text-success">
            <Check className="h-3.5 w-3.5" />
          </span>
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm lg:text-base font-medium text-muted-foreground line-through">
              {tarea.titulo}
            </span>
            {(tarea.ejecutadaPor || ejecutadaTexto) && (
              <span className="text-[11px] sm:text-xs text-muted-foreground line-through">
                {tarea.ejecutadaPor?.nombre || 'Completada'}
                {ejecutadaTexto ? ` · ${ejecutadaTexto}` : ''}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role={!completada && onSelect ? 'button' : undefined}
      tabIndex={!completada && onSelect ? 0 : undefined}
      onClick={() => !completada && onSelect?.(tarea)}
      onKeyDown={(e) => {
        if (!completada && onSelect && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSelect(tarea);
        }
      }}
      className={cn(
        'flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-lg border px-3.5 py-3 sm:px-4 sm:py-3.5 transition-colors',
        !completada && onSelect && 'cursor-pointer hover:border-primary/60',
        tarea.vencida
          ? 'border-destructive-border border-l-4 border-l-destructive bg-destructive-surface'
          : tarea.origen === 'CATERING'
            ? 'border-border border-l-4 border-l-chart-4 bg-card'
            : esCompartida
              ? 'border-border border-l-4 border-l-chart-5 bg-card'
              : 'border-border bg-card',
      )}
    >
      <div className="flex items-start sm:items-center gap-3">
        <span className="mt-0.5 sm:mt-0 h-5 w-5 sm:h-6 sm:w-6 shrink-0 rounded-full border-2 border-muted-foreground/50" />
        <div className="flex flex-col">
          <span className="text-sm sm:text-base font-semibold text-foreground">
            {tarea.titulo}
          </span>
          {tarea.origen === 'CATERING' && tarea.pedidoCatering && (
            <span className="text-[11px] sm:text-xs text-muted-foreground">
              {tarea.pedidoCatering.nombreCliente}
            </span>
          )}
        </div>
      </div>

      {/* Badges de origen y estado vencida / hasta */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pl-8 sm:pl-0 shrink-0">
        {tarea.origen === 'CATERING' && (
          <span className="inline-flex items-center rounded-md border border-badge-catering-border bg-badge-catering px-2 py-0.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-badge-catering-foreground">
            CATERING
          </span>
        )}

        {tarea.origen === 'PLAN_DEL_DIA' && (
          <span className="inline-flex items-center rounded-md border border-badge-extra-border bg-badge-extra px-2 py-0.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-badge-extra-foreground">
            EXTRA
          </span>
        )}

        {tarea.vencida ? (
          <span className="inline-flex items-center rounded-md bg-destructive px-2 py-0.5 text-[10px] sm:text-xs font-bold uppercase tracking-wide text-destructive-foreground">
            VENCIDA{horaLimiteTexto ? ` · ${horaLimiteTexto}` : ''}
          </span>
        ) : (
          horaLimiteTexto && (
            <span className="inline-flex items-center rounded-md border border-border bg-secondary px-2 py-0.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              HASTA {horaLimiteTexto}
            </span>
          )
        )}
      </div>
    </div>
  );
}

export function TableroZonaSection({
  zona,
  onSelectTarea,
}: TableroZonaSectionProps) {
  const esCompartidas = zona.nombre.toLowerCase().includes('compartidas');
  const tareasPendientes = zona.tareas.filter(
    (t) => t.estado === 'PENDIENTE' || t.estado === 'EN_PROGRESO',
  );

  return (
    <section
      className={cn(
        'space-y-3',
        esCompartidas &&
          'rounded-xl border border-dashed border-badge-extra-border bg-badge-extra/25 p-3.5 sm:p-5',
      )}
    >
      {/* Cabecera de la zona */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          {esCompartidas && (
            <span
              aria-hidden="true"
              className="text-base sm:text-lg leading-none shrink-0"
            >
              🤝
            </span>
          )}
          <h2
            className={cn(
              'text-sm sm:text-base lg:text-lg font-bold tracking-tight',
              esCompartidas ? 'text-badge-extra-foreground' : 'text-warning',
            )}
          >
            {esCompartidas
              ? 'Tareas compartidas de cierre'
              : zona.nombre.replace('.', ' · ')}
          </h2>
        </div>

        <span className="text-xs sm:text-sm text-muted-foreground tabular-nums">
          {zona.resumen.completadas}/{zona.resumen.total} hechas
          {esCompartidas ? ' · cualquiera puede tomarlas' : ''}
        </span>
      </div>

      {/* Lista de tareas pendientes */}
      {tareasPendientes.length > 0 ? (
        <div className="space-y-2">
          {tareasPendientes.map((tarea) => (
            <TareaFila
              key={tarea.id}
              tarea={tarea}
              esCompartida={esCompartidas}
              onSelect={onSelectTarea}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-card/50 px-4 py-4 text-center text-xs sm:text-sm text-muted-foreground">
          No hay tareas pendientes en esta zona.
        </div>
      )}
    </section>
  );
}
