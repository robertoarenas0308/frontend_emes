'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import CustomModal from '@/components/ui/custom-modal';
import {
  CreatePlantillaRutinaDiariaPayload,
  PlantillaRutinaDiariaItem,
  ZonaCatalogoItem,
} from '@/types';

interface AgregarRutinaDiariaModalProps {
  isOpen: boolean;
  onClose: () => void;
  zonasCatalogo: ZonaCatalogoItem[];
  tareaAEditar?: PlantillaRutinaDiariaItem | null;
  isSubmitting: boolean;
  onGuardar: (payload: CreatePlantillaRutinaDiariaPayload, id?: string) => void;
}

export function AgregarRutinaDiariaModal({
  isOpen,
  onClose,
  zonasCatalogo,
  tareaAEditar = null,
  isSubmitting,
  onGuardar,
}: AgregarRutinaDiariaModalProps) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [zonaId, setZonaId] = useState('');
  const [horaInicio, setHoraInicio] = useState('07:00');
  const [horaFin, setHoraFin] = useState('');
  const [orden, setOrden] = useState('0');

  useEffect(() => {
    if (!isOpen) return;

    if (tareaAEditar) {
      setTitulo(tareaAEditar.titulo || '');
      setDescripcion(tareaAEditar.descripcion || '');
      setZonaId(tareaAEditar.zonaId || zonasCatalogo[0]?.id || '');
      setHoraInicio((tareaAEditar.horaInicio || '07:00').slice(0, 5));
      setHoraFin((tareaAEditar.horaFin || '').slice(0, 5));
      setOrden(String(tareaAEditar.orden ?? 0));
    } else {
      setTitulo('');
      setDescripcion('');
      setZonaId(zonasCatalogo[0]?.id || '');
      setHoraInicio('07:00');
      setHoraFin('');
      setOrden('0');
    }
  }, [isOpen, tareaAEditar, zonasCatalogo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo.trim() || !zonaId || !horaInicio) return;

    onGuardar(
      {
        titulo: titulo.trim(),
        ...(descripcion.trim()
          ? { descripcion: descripcion.trim() }
          : { descripcion: null }),
        horaInicio,
        horaFin: horaFin || '',
        zonaId,
        ...(tareaAEditar
          ? { orden: Math.max(0, Number.parseInt(orden || '0', 10) || 0) }
          : {}),
      },
      tareaAEditar?.id,
    );
  };

  return (
    <CustomModal
      isOpen={isOpen}
      closeModal={onClose}
      title={
        tareaAEditar
          ? 'Editar tarea de rutina diaria'
          : 'Agregar tarea a rutina diaria'
      }
      description="Esta tarea quedará guardada en el catálogo y se generará automáticamente cada día."
    >
      <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="rutina-titulo"
            className="text-xs font-medium text-muted-foreground"
          >
            Título
          </label>
          <input
            id="rutina-titulo"
            type="text"
            required
            maxLength={200}
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ej. Abrir caja y contar fondo"
            className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="rutina-descripcion"
            className="text-xs font-medium text-muted-foreground"
          >
            Descripción (opcional)
          </label>
          <textarea
            id="rutina-descripcion"
            rows={2}
            maxLength={500}
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Instrucciones adicionales..."
            className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="rutina-zona"
            className="text-xs font-medium text-muted-foreground"
          >
            Zona
          </label>
          <select
            id="rutina-zona"
            required
            value={zonaId}
            onChange={(e) => setZonaId(e.target.value)}
            className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
          >
            {zonasCatalogo.map((z) => (
              <option key={z.id} value={z.id}>
                {z.nombre}
              </option>
            ))}
          </select>
        </div>

        {tareaAEditar && (
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rutina-orden"
              className="text-xs font-medium text-muted-foreground"
            >
              Orden
            </label>
            <input
              id="rutina-orden"
              type="number"
              min={0}
              required
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rutina-hora-inicio"
              className="text-xs font-medium text-muted-foreground"
            >
              Hora inicio
            </label>
            <input
              id="rutina-hora-inicio"
              type="time"
              required
              value={horaInicio}
              onChange={(e) => setHoraInicio(e.target.value)}
              onClick={(e) => e.currentTarget.showPicker?.()}
              className="h-10 w-full cursor-pointer rounded-lg border border-border bg-input px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rutina-hora-fin"
              className="text-xs font-medium text-muted-foreground"
            >
              Hora fin (opcional)
            </label>
            <input
              id="rutina-hora-fin"
              type="time"
              value={horaFin}
              onChange={(e) => setHoraFin(e.target.value)}
              onClick={(e) => e.currentTarget.showPicker?.()}
              className="h-10 w-full cursor-pointer rounded-lg border border-border bg-input px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="h-9 rounded-lg border border-border bg-secondary px-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSubmitting || !titulo.trim() || !zonaId || !horaInicio}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>Guardar en catálogo</span>
          </button>
        </div>
      </form>
    </CustomModal>
  );
}
