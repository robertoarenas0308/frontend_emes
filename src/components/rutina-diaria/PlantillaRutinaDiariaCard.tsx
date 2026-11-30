'use client';

import dayjs from 'dayjs';
import { Loader2, Pencil, Trash2 } from 'lucide-react';
import { PlantillaRutinaDiariaItem, RutinaDiariaZonaGrupo } from '@/types';

interface PlantillaRutinaDiariaCardProps {
  gruposPorZona: RutinaDiariaZonaGrupo[];
  isLoading: boolean;
  puedeEditar: boolean;
  puedeEliminar: boolean;
  isDeleting: boolean;
  onEditar: (tarea: PlantillaRutinaDiariaItem) => void;
  onEliminar: (tarea: PlantillaRutinaDiariaItem) => void;
}

function formatearHora(hora: string | null): string | null {
  if (!hora) return null;
  const parsed = dayjs(hora);
  if (parsed.isValid()) {
    return parsed.format('h:mm A');
  }
  const [hh, mm] = hora.split(':');
  if (!hh || !mm) return hora;
  return dayjs(`2000-01-01T${hh.padStart(2, '0')}:${mm.slice(0, 2)}:00`).format(
    'h:mm A',
  );
}

export function PlantillaRutinaDiariaCard({
  gruposPorZona,
  isLoading,
  puedeEditar,
  puedeEliminar,
  isDeleting,
  onEditar,
  onEliminar,
}: PlantillaRutinaDiariaCardProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5 lg:p-6">
      <h2 className="mb-1.5 text-base sm:text-lg font-bold tracking-tight text-warning">
        Plantilla de rutina diaria
      </h2>
      <p className="mb-5 text-xs sm:text-sm text-muted-foreground">
        Cada día nuevo arranca con esta rutina ya cargada y asignada por zona.
        El manager solo revisa y agrega lo extraordinario. (En el MVP la
        plantilla se edita desde la configuración.)
      </p>

      {isLoading ? (
        <div className="flex min-h-[140px] items-center justify-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          <span>Cargando plantilla de rutina diaria...</span>
        </div>
      ) : gruposPorZona.length === 0 ? (
        <p className="py-6 text-center text-xs sm:text-sm text-muted-foreground">
          No hay tareas configuradas en la plantilla de rutina diaria.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {gruposPorZona.map((grupo) => (
            <div key={grupo.zonaId} className="flex flex-col">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-warning">
                {grupo.zonaNombre.replace('.', ' · ')}
              </h3>

              <div className="divide-y divide-border">
                {grupo.tareas.map((tarea) => {
                  const desde = formatearHora(tarea.horaInicio);
                  const hasta = formatearHora(tarea.horaFin);

                  return (
                    <div
                      key={tarea.id}
                      className="flex flex-col gap-2 py-3 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="text-sm font-medium text-foreground">
                        {tarea.titulo}
                      </span>

                      <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs sm:justify-end shrink-0">
                        <div className="flex items-center gap-2.5">
                          {desde && (
                            <span className="text-muted-foreground">
                              desde {desde}
                            </span>
                          )}

                          {hasta ? (
                            <span className="rounded-md border border-border bg-secondary px-2 py-0.5 font-mono text-[11px] font-medium text-foreground">
                              HASTA {hasta}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">
                              sin hora límite
                            </span>
                          )}
                        </div>

                        {(puedeEditar || puedeEliminar) && (
                          <div className="flex items-center gap-1.5">
                            {puedeEditar && (
                              <button
                                type="button"
                                onClick={() => onEditar(tarea)}
                                title="Editar tarea"
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                            )}

                            {puedeEliminar && (
                              <button
                                type="button"
                                disabled={isDeleting}
                                onClick={() => onEliminar(tarea)}
                                title="Eliminar tarea"
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:border-destructive-border hover:bg-destructive-surface hover:text-destructive disabled:opacity-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
