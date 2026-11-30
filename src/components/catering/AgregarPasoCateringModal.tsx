'use client';

import { useEffect, useState } from 'react';
import CustomModal from '@/components/ui/custom-modal';
import { ZonaCatalogoItem } from '@/types';

interface AgregarPasoCateringModalProps {
  isOpen: boolean;
  onClose: () => void;
  zonasCatalogo: ZonaCatalogoItem[];
  onAgregar: (paso: {
    titulo: string;
    minutosAntes: number;
    zonaId: string;
  }) => void;
}

export function AgregarPasoCateringModal({
  isOpen,
  onClose,
  zonasCatalogo,
  onAgregar,
}: AgregarPasoCateringModalProps) {
  const [titulo, setTitulo] = useState('');
  const [minutosAntes, setMinutosAntes] = useState('30');
  const [zonaId, setZonaId] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTitulo('');
      setMinutosAntes('30');
      setZonaId(zonasCatalogo[0]?.id || '');
    }
  }, [isOpen, zonasCatalogo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo.trim() || !zonaId) return;
    const minutos = Math.max(0, Number.parseInt(minutosAntes || '0', 10) || 0);
    onAgregar({
      titulo: titulo.trim(),
      minutosAntes: minutos,
      zonaId,
    });
  };

  return (
    <CustomModal
      isOpen={isOpen}
      closeModal={onClose}
      title="Agregar tarea temporal de catering"
      description="Esta tarea se agregará solo para este pedido, con opción de guardarla en el catálogo si tienes permiso."
    >
      <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="modal-paso-titulo"
            className="text-xs font-medium text-muted-foreground"
          >
            Título de la tarea
          </label>
          <input
            id="modal-paso-titulo"
            type="text"
            required
            maxLength={200}
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ej. Preparar estación especial de postres"
            className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="modal-paso-minutos"
              className="text-xs font-medium text-muted-foreground"
            >
              Minutos antes de la salida
            </label>
            <input
              id="modal-paso-minutos"
              type="number"
              min={0}
              required
              value={minutosAntes}
              onChange={(e) => setMinutosAntes(e.target.value)}
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="modal-paso-zona"
              className="text-xs font-medium text-muted-foreground"
            >
              Zona asignada
            </label>
            <select
              id="modal-paso-zona"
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
        </div>

        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-lg border border-border bg-secondary px-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={!titulo.trim() || !zonaId}
            className="h-9 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            Agregar a la lista
          </button>
        </div>
      </form>
    </CustomModal>
  );
}
