'use client';

import { BookmarkPlus, Loader2, Trash2 } from 'lucide-react';
import {
  CateringDiaOption,
  CateringPasoLocal,
  ZonaCatalogoItem,
} from '@/types';

interface ProgramarCateringCardProps {
  cliente: string;
  onClienteChange: (value: string) => void;
  dia: CateringDiaOption;
  onDiaChange: (value: CateringDiaOption) => void;
  horaSalida: string;
  onHoraSalidaChange: (value: string) => void;
  zonasCatalogo: ZonaCatalogoItem[];
  tareasLista: CateringPasoLocal[];
  onCambiarZonaPaso: (pasoId: string, zonaId: string) => void;
  onEliminarPasoTemporal: (pasoId: string) => void;
  onGuardarEnCatalogo: (paso: CateringPasoLocal) => void;
  guardandoCatalogoId: string | null;
  puedeCrearPlantilla: boolean;
  isLoading: boolean;
  isSubmitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export function ProgramarCateringCard({
  cliente,
  onClienteChange,
  dia,
  onDiaChange,
  horaSalida,
  onHoraSalidaChange,
  zonasCatalogo,
  tareasLista,
  onCambiarZonaPaso,
  onEliminarPasoTemporal,
  onGuardarEnCatalogo,
  guardandoCatalogoId,
  puedeCrearPlantilla,
  isLoading,
  isSubmitting,
  onSubmit,
}: ProgramarCateringCardProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5 lg:p-6">
      <h2 className="mb-4 text-base sm:text-lg font-bold tracking-tight text-warning">
        Programar catering
      </h2>

      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        {/* Fila superior: Cliente, Día, Hora de salida */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="catering-cliente"
              className="text-xs font-medium text-muted-foreground"
            >
              Cliente
            </label>
            <input
              id="catering-cliente"
              type="text"
              value={cliente}
              onChange={(e) => onClienteChange(e.target.value)}
              placeholder="Ej. Clínica Sur"
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="catering-dia"
              className="text-xs font-medium text-muted-foreground"
            >
              Día
            </label>
            <select
              id="catering-dia"
              value={dia}
              onChange={(e) =>
                onDiaChange(e.target.value as CateringDiaOption)
              }
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            >
              <option value="hoy">Hoy</option>
              <option value="manana">Mañana</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="catering-hora-salida"
              className="text-xs font-medium text-muted-foreground"
            >
              Hora de salida
            </label>
            <input
              id="catering-hora-salida"
              type="time"
              value={horaSalida}
              onChange={(e) => onHoraSalidaChange(e.target.value)}
              onClick={(e) => e.currentTarget.showPicker?.()}
              className="h-10 w-full cursor-pointer rounded-lg border border-border bg-input px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>
        </div>

        <p className="text-xs sm:text-sm text-muted-foreground">
          Define qué parte hace cada zona. Cada paso queda con su hora límite,
          contando hacia atrás desde la salida.
        </p>

        {/* Lista de pasos */}
        {isLoading ? (
          <div className="flex min-h-[120px] items-center justify-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
            <span>Cargando plantilla de catering...</span>
          </div>
        ) : tareasLista.length === 0 ? (
          <p className="py-4 text-center text-xs sm:text-sm text-muted-foreground">
            No hay pasos configurados en la plantilla de catering.
          </p>
        ) : (
          <div className="divide-y divide-border">
            {tareasLista.map((paso) => {
              const etiquetaTiempo =
                paso.minutosAntes === 0
                  ? 'Salida'
                  : `-${paso.minutosAntes} min`;
              const estaGuardando = guardandoCatalogoId === paso.id;

              return (
                <div
                  key={paso.id}
                  className="flex flex-col gap-2.5 py-3 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-sm font-medium text-foreground truncate">
                      {paso.titulo}
                    </span>
                    {paso.esTemporal && (
                      <span className="shrink-0 rounded-md border border-warning/40 bg-warning/10 px-1.5 py-0.5 text-[11px] font-medium text-warning">
                        Temporal
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end shrink-0">
                    {paso.esTemporal && puedeCrearPlantilla && (
                      <button
                        type="button"
                        disabled={estaGuardando}
                        onClick={() => onGuardarEnCatalogo(paso)}
                        title="Guardar paso en el catálogo fijo"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-secondary px-2.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
                      >
                        {estaGuardando ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <BookmarkPlus className="h-3.5 w-3.5" />
                        )}
                        <span>Agregar a catálogo</span>
                      </button>
                    )}
                      
                    <select
                      value={paso.zonaId}
                      onChange={(e) =>
                        onCambiarZonaPaso(paso.id, e.target.value)
                      }
                      aria-label={`Zona para ${paso.titulo}`}
                      className="h-9 min-w-[140px] rounded-lg border border-border bg-input px-3 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
                    >
                      {zonasCatalogo.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.nombre}
                        </option>
                      ))}
                    </select>

                    <span className="w-[70px] text-right font-mono text-xs text-muted-foreground">
                      {etiquetaTiempo}
                    </span>

                    {paso.esTemporal && (
                      <button
                        type="button"
                        onClick={() => onEliminarPasoTemporal(paso.id)}
                        title="Quitar paso temporal"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:border-destructive-border hover:bg-destructive-surface hover:text-destructive"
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

        <div>
          <button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>Programar catering</span>
          </button>
        </div>
      </form>
    </section>
  );
}
