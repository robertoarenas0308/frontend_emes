'use client';

import dayjs from 'dayjs';
import { TareaZonaItem } from '@/types';

interface RegistroHoyCardProps {
  tareas: TareaZonaItem[];
}

export function RegistroHoyCard({ tareas }: RegistroHoyCardProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5 lg:p-6">
      <h2 className="mb-4 text-base sm:text-lg font-bold tracking-tight text-warning">
        Registro de hoy
      </h2>

      {tareas.length === 0 ? (
        <p className="py-4 text-center text-xs sm:text-sm text-muted-foreground">
          Aún no hay tareas completadas hoy.
        </p>
      ) : (
        <div className="divide-y divide-border">
          {tareas.map((tarea) => {
            const horaTexto = tarea.ejecutadaEn
              ? dayjs(tarea.ejecutadaEn).format('h:mm A')
              : '—';

            return (
              <div
                key={tarea.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-[70px] shrink-0 font-mono text-xs text-muted-foreground">
                    {horaTexto}
                  </span>
                  <span className="text-sm font-medium text-foreground truncate">
                    {tarea.titulo}
                  </span>
                </div>

                <span className="shrink-0 text-xs sm:text-sm font-medium text-emerald-400">
                  {tarea.ejecutadaPor?.nombre || '—'}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
