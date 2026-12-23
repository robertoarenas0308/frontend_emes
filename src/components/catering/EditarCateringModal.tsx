'use client';

import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import CustomModal from '@/components/ui/custom-modal';
import { PedidoCateringItem, ZonaCatalogoItem } from '@/types';

interface EditarCateringModalProps {
  pedido: PedidoCateringItem | null;
  onClose: () => void;
  zonasCatalogo: ZonaCatalogoItem[];
  isUpdating: boolean;
  onGuardarNombre: (pedidoCateringId: string, nombreCliente: string) => void;
  onCambiarZona: (tareaZonaId: string, zonaId: string) => void;
  onCambiarHora: (tareaZonaId: string, horaLimite: string | null) => void;
}

export function EditarCateringModal({
  pedido,
  onClose,
  zonasCatalogo,
  isUpdating,
  onGuardarNombre,
  onCambiarZona,
  onCambiarHora,
}: EditarCateringModalProps) {
  const [nombreCliente, setNombreCliente] = useState('');

  useEffect(() => {
    setNombreCliente(pedido?.nombreCliente || '');
  }, [pedido]);

  const fechaBaseStr = pedido?.fechaServicio?.slice(0, 10) || '';
  const tareas = pedido?.tareas || [];
  const nombreCambiado =
    Boolean(pedido) &&
    nombreCliente.trim() !== '' &&
    nombreCliente.trim() !== pedido?.nombreCliente;

  return (
    <CustomModal
      isOpen={Boolean(pedido)}
      closeModal={onClose}
      classW="sm:max-w-3xl"
      title={
        pedido ? `Editar catering: ${pedido.nombreCliente}` : 'Editar catering'
      }
      description="Modifica el nombre del cliente, la zona o la hora límite de cada tarea."
    >
      {pedido && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!nombreCambiado || isUpdating) return;
            onGuardarNombre(pedido.id, nombreCliente.trim());
          }}
          className="mt-2 flex flex-col gap-2 rounded-xl border border-border bg-background/40 p-3 sm:flex-row sm:items-end"
        >
          <div className="flex flex-1 flex-col gap-1">
            <label
              htmlFor="editar-catering-nombre"
              className="text-xs font-medium text-muted-foreground"
            >
              Nombre del cliente / catering
            </label>
            <input
              id="editar-catering-nombre"
              type="text"
              required
              maxLength={150}
              value={nombreCliente}
              onChange={(e) => setNombreCliente(e.target.value)}
              className="h-9 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>
          <button
            type="submit"
            disabled={!nombreCambiado || isUpdating}
            className="h-9 shrink-0 rounded-lg bg-primary px-4 text-xs sm:text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            Guardar nombre
          </button>
        </form>
      )}

      <div className="mt-3 flex max-h-[55vh] flex-col divide-y divide-border overflow-y-auto pr-1">
        {tareas.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            Este catering no tiene tareas asociadas.
          </p>
        ) : (
          tareas.map((tarea) => {
            const esCompletada = tarea.estado === 'COMPLETADA';
            const horaValue = tarea.horaLimite
              ? dayjs(tarea.horaLimite).format('HH:mm')
              : '';
            const zonaActual = tarea.zonaId || tarea.zona?.id || '';

            return (
              <div
                key={tarea.id}
                className="flex flex-col gap-2.5 py-3 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium text-foreground truncate">
                    {tarea.titulo || 'Tarea de catering'}
                  </span>
                  {esCompletada && (
                    <span className="text-xs text-emerald-500">Completada</span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <input
                    type="time"
                    defaultValue={horaValue}
                    disabled={esCompletada || isUpdating}
                    onChange={(e) => {
                      const val = e.target.value;
                      const iso =
                        val && fechaBaseStr
                          ? dayjs(`${fechaBaseStr}T${val}:00`).toISOString()
                          : null;
                      onCambiarHora(tarea.id, iso);
                    }}
                    onClick={(e) => e.currentTarget.showPicker?.()}
                    className="h-9 w-[125px] cursor-pointer rounded-lg border border-border bg-input px-2.5 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  />

                  <select
                    value={zonaActual}
                    disabled={esCompletada || isUpdating}
                    onChange={(e) => onCambiarZona(tarea.id, e.target.value)}
                    className="h-9 min-w-[150px] rounded-lg border border-border bg-input px-2.5 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {zonasCatalogo.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.nombre}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="h-9 rounded-lg border border-border bg-secondary px-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted"
        >
          Cerrar
        </button>
      </div>
    </CustomModal>
  );
}
