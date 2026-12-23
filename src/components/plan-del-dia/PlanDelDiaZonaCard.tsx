'use client';

import dayjs from 'dayjs';
import { Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  PlanDelDiaTab,
  TareaZonaItem,
  ZonaCatalogoItem,
  ZonaTablero,
} from '@/types';

interface PlanDelDiaZonaCardProps {
  tabActivo: PlanDelDiaTab;
  zona: ZonaTablero;
  zonasCatalogo: ZonaCatalogoItem[];
  puedeEliminar: boolean;
  isDeleting?: boolean;
  onReabrir?: (tarea: TareaZonaItem) => void;
  onMoverManana?: (tarea: TareaZonaItem) => void;
  onEliminar?: (tarea: TareaZonaItem) => void;
  onCambiarZona?: (tarea: TareaZonaItem, zonaId: string) => void;
  onCambiarHora?: (tarea: TareaZonaItem, horaHHmm: string) => void;
}

export function PlanDelDiaZonaCard({
  tabActivo,
  zona,
  zonasCatalogo,
  puedeEliminar,
  isDeleting = false,
  onReabrir,
  onMoverManana,
  onEliminar,
  onCambiarZona,
  onCambiarHora,
}: PlanDelDiaZonaCardProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5 lg:p-6">
      <h2 className="mb-3 text-base sm:text-lg font-bold tracking-tight text-warning">
        {zona.nombre.replace('.', ' · ')}
      </h2>

      {zona.tareas.length === 0 ? (
        <p className="py-4 text-center text-xs sm:text-sm text-muted-foreground">
          No hay tareas programadas en esta zona.
        </p>
      ) : (
        <div className="divide-y divide-border">
          {zona.tareas.map((tarea) => {
            const esCompletada = tarea.estado === 'COMPLETADA';
            const horaInputValue = tarea.horaLimite
              ? dayjs(tarea.horaLimite).format('HH:mm')
              : '';
            const ejecutadaTexto = tarea.ejecutadaEn
              ? dayjs(tarea.ejecutadaEn).format('h:mm A')
              : null;

            return (
              <div
                key={tarea.id}
                className="flex flex-col gap-3 py-3 first:pt-1 last:pb-1 md:flex-row md:items-center md:justify-between"
              >
                {/* Título y subtítulo de estado */}
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span
                    className={cn(
                      'text-sm sm:text-base font-medium truncate',
                      esCompletada
                        ? 'text-muted-foreground'
                        : 'text-foreground',
                    )}
                  >
                    {tarea.titulo}
                  </span>

                  {esCompletada && (tarea.ejecutadaPor || ejecutadaTexto) && (
                    <span className="text-xs text-success">
                      ✓ {tarea.ejecutadaPor?.nombre || 'Completada'}
                      {ejecutadaTexto ? ` · ${ejecutadaTexto}` : ''}
                    </span>
                  )}

                  {!esCompletada && tarea.vencida && (
                    <span className="text-xs font-medium text-destructive">
                      Vencida
                    </span>
                  )}
                </div>

                {/* Controles de edición rápida y acciones */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <input
                    type="time"
                    defaultValue={horaInputValue}
                    disabled={esCompletada || isDeleting}
                    onChange={(e) => onCambiarHora?.(tarea, e.target.value)}
                    onClick={(e) => e.currentTarget.showPicker?.()}
                    aria-label={`Hora límite de ${tarea.titulo}`}
                    className="h-9 w-[125px] cursor-pointer rounded-lg border border-border bg-input px-2.5 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50"
                  />

                  <select
                    value={tarea.zonaId}
                    disabled={esCompletada || isDeleting}
                    onChange={(e) => onCambiarZona?.(tarea, e.target.value)}
                    aria-label={`Zona de ${tarea.titulo}`}
                    className="h-9 min-w-[130px] max-w-[170px] rounded-lg border border-border bg-input px-2.5 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {zonasCatalogo.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.nombre}
                      </option>
                    ))}
                  </select>

                  {tabActivo === 'hoy' &&
                    (esCompletada ? (
                      <button
                        type="button"
                        onClick={() => onReabrir?.(tarea)}
                        className="h-9 rounded-lg border border-border bg-secondary px-3 text-xs sm:text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        Reabrir
                      </button>
                    ) : (
                      Boolean(tarea.planDelDiaId) && (
                        <button
                          type="button"
                          onClick={() => onMoverManana?.(tarea)}
                          className="h-9 rounded-lg border border-border bg-secondary px-3 text-xs sm:text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          ↩ Mañana
                        </button>
                      )
                    ))}

                  {!esCompletada &&
                    puedeEliminar &&
                    (Boolean(tarea.planDelDiaId) ||
                      tarea.origen === 'CATERING') && (
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => onEliminar?.(tarea)}
                      title="Eliminar tarea del plan del día"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:border-destructive-border hover:bg-destructive-surface hover:text-destructive disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
