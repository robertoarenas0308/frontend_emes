'use client';

import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { Loader2, Pencil, Trash2 } from 'lucide-react';
import { PedidoCateringItem } from '@/types';

interface CateringsProgramadosCardProps {
  pedidos: PedidoCateringItem[];
  isLoading: boolean;
  puedeEditar: boolean;
  puedeEliminar: boolean;
  isDeleting: boolean;
  onEditar: (pedido: PedidoCateringItem) => void;
  onEliminar: (pedido: PedidoCateringItem) => void;
}

export function CateringsProgramadosCard({
  pedidos,
  isLoading,
  puedeEditar,
  puedeEliminar,
  isDeleting,
  onEditar,
  onEliminar,
}: CateringsProgramadosCardProps) {
  const [hoyStr, setHoyStr] = useState('');
  const [mananaStr, setMananaStr] = useState('');

  useEffect(() => {
    setHoyStr(dayjs().format('YYYY-MM-DD'));
    setMananaStr(dayjs().add(1, 'day').format('YYYY-MM-DD'));
  }, []);

  const obtenerBadgeDia = (fechaServicio: string) => {
    const fecha = fechaServicio.slice(0, 10);
    if (fecha === hoyStr) return 'HOY';
    if (fecha === mananaStr) return 'MAÑANA';
    return dayjs(fecha).format('DD/MM');
  };

  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5 lg:p-6">
      <h2 className="mb-4 text-base sm:text-lg font-bold tracking-tight text-warning">
        Caterings programados
      </h2>

      {isLoading ? (
        <div className="flex min-h-[100px] items-center justify-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-primary" />
          <span>Cargando caterings programados...</span>
        </div>
      ) : pedidos.length === 0 ? (
        <p className="py-4 text-center text-xs sm:text-sm text-muted-foreground">
          No hay caterings programados.
        </p>
      ) : (
        <div className="divide-y divide-border">
          {pedidos.map((pedido) => {
            const tareas = pedido.tareas || [];
            const total = tareas.length;
            const completadas = tareas.filter(
              (t) => t.estado === 'COMPLETADA',
            ).length;
            const horaSalidaTexto = pedido.horaSalida
              ? dayjs(pedido.horaSalida).format('h:mm A')
              : '';
            const badgeDia = obtenerBadgeDia(pedido.fechaServicio);

            // Agrupar conteo por zona (ej. "Frente 4 · Cocina 4 tareas")
            const conteoPorZona = tareas.reduce<Record<string, number>>(
              (acc, t) => {
                const nombre = t.zona?.nombre || 'Zona';
                acc[nombre] = (acc[nombre] || 0) + 1;
                return acc;
              },
              {},
            );
            const resumenZonas = Object.entries(conteoPorZona)
              .map(([nombre, count]) => `${nombre} ${count}`)
              .join(' · ');

            return (
              <div
                key={pedido.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm sm:text-base font-semibold text-foreground truncate">
                      {pedido.nombreCliente}
                    </span>
                    <span className="rounded-md border border-primary/40 bg-primary/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-primary">
                      {badgeDia}
                    </span>
                  </div>

                  <span className="text-xs text-muted-foreground">
                    {horaSalidaTexto ? `Sale ${horaSalidaTexto}` : ''}
                    {horaSalidaTexto && resumenZonas ? ' · ' : ''}
                    {resumenZonas ? `${resumenZonas} tareas` : ''}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {total > 0 && (
                    <span className="font-mono text-xs sm:text-sm text-muted-foreground">
                      {completadas}/{total}
                    </span>
                  )}

                  {puedeEditar && (
                    <button
                      type="button"
                      onClick={() => onEditar(pedido)}
                      title="Editar tareas del catering"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                  )}

                  {puedeEliminar && (
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => onEliminar(pedido)}
                      title="Eliminar catering"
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
