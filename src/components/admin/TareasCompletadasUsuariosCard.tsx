'use client';

import { Loader2 } from 'lucide-react';

export interface ResumenUsuarioItem {
  usuarioId: string;
  nombre: string;
  zonaNombre: string | null;
  hoy: number;
  previos5Dias: number;
  total: number;
}

interface TareasCompletadasUsuariosCardProps {
  items: ResumenUsuarioItem[];
  isLoading: boolean;
}

export function TareasCompletadasUsuariosCard({
  items,
  isLoading,
}: TareasCompletadasUsuariosCardProps) {
  const maxTotal = Math.max(1, ...items.map((i) => i.total));

  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5 lg:p-6">
      <h2 className="text-base sm:text-lg font-bold tracking-tight text-warning">
        Tareas completadas hoy y últimos 5 días
      </h2>
      <p className="mt-1 mb-5 text-xs sm:text-sm text-muted-foreground">
        Cada vez que alguien toca una tarea, queda registrado quién la hizo y a
        qué hora.
      </p>

      {isLoading ? (
        <div className="flex min-h-[120px] items-center justify-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-primary" />
          <span>Cargando actividad por usuario...</span>
        </div>
      ) : items.length === 0 ? (
        <p className="py-6 text-center text-xs sm:text-sm text-muted-foreground">
          No hay tareas completadas registradas en los últimos 5 días.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((item) => {
            const pctPrevios = (item.previos5Dias / maxTotal) * 100;
            const pctHoy = (item.hoy / maxTotal) * 100;

            return (
              <div
                key={item.usuarioId}
                className="grid grid-cols-[130px_1fr_36px] items-center gap-3 sm:grid-cols-[170px_1fr_44px]"
              >
                <div className="flex items-baseline gap-1.5 min-w-0">
                  <span className="text-xs sm:text-sm font-semibold text-foreground truncate">
                    {item.nombre}
                  </span>
                  {item.zonaNombre && (
                    <span className="text-[11px] text-muted-foreground truncate">
                      {item.zonaNombre}
                    </span>
                  )}
                </div>

                <div className="flex h-3.5 w-full overflow-hidden rounded bg-muted/40">
                  {pctPrevios > 0 && (
                    <div
                      style={{ width: `${pctPrevios}%` }}
                      className="h-full bg-muted-foreground/50 transition-all"
                      title={`5 días previos: ${item.previos5Dias}`}
                    />
                  )}
                  {pctHoy > 0 && (
                    <div
                      style={{ width: `${pctHoy}%` }}
                      className="h-full bg-emerald-500 transition-all"
                      title={`Hoy: ${item.hoy}`}
                    />
                  )}
                </div>

                <span className="text-right font-mono text-xs sm:text-sm font-semibold text-foreground">
                  {item.total}
                </span>
              </div>
            );
          })}

          <div className="mt-2 flex items-center gap-5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-muted-foreground/50" />
              <span>5 días previos</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-emerald-500" />
              <span>Hoy</span>
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
