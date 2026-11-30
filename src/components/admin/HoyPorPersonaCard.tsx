'use client';

import { Loader2 } from 'lucide-react';

export interface HoyPorPersonaItem {
  usuarioId: string;
  nombre: string;
  zonaNombre: string | null;
  hoy: number;
  hoyEnSuZona: number;
  hoyApoyoCompartidas: number;
}

interface HoyPorPersonaCardProps {
  items: HoyPorPersonaItem[];
  isLoading: boolean;
}

export function HoyPorPersonaCard({
  items,
  isLoading,
}: HoyPorPersonaCardProps) {
  const itemsHoy = items.filter((item) => item.hoy > 0);

  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5 lg:p-6">
      <h2 className="mb-4 text-base sm:text-lg font-bold tracking-tight text-warning">
        Completadas del día por usuario
      </h2>

      {isLoading ? (
        <div className="flex min-h-[100px] items-center justify-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-primary" />
          <span>Cargando completadas del día...</span>
        </div>
      ) : itemsHoy.length === 0 ? (
        <p className="py-4 text-center text-xs sm:text-sm text-muted-foreground">
          Aún no hay tareas completadas hoy.
        </p>
      ) : (
        <div className="divide-y divide-border">
          {itemsHoy.map((item) => (
            <div
              key={item.usuarioId}
              className="flex flex-col gap-1.5 py-3 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-foreground truncate">
                  {item.nombre}
                </span>
                {item.zonaNombre && (
                  <span className="text-xs text-muted-foreground truncate">
                    {item.zonaNombre}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs sm:justify-end shrink-0">
                <span className="text-muted-foreground">
                  {item.hoyEnSuZona} en su zona
                </span>
                <span className="text-sky-400">
                  {item.hoyApoyoCompartidas} de apoyo / compartidas
                </span>
                <span className="w-6 text-right font-mono text-sm font-bold text-foreground">
                  {item.hoy}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
