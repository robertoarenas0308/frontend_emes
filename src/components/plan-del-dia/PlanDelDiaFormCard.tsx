'use client';

import { Loader2 } from 'lucide-react';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import {
  PlanDelDiaFormValues,
  PlanDelDiaTab,
  ZonaCatalogoItem,
} from '@/types';

interface PlanDelDiaFormCardProps {
  tabActivo: PlanDelDiaTab;
  zonas: ZonaCatalogoItem[];
  isLoadingZonas: boolean;
  isCreating: boolean;
  register: UseFormRegister<PlanDelDiaFormValues>;
  errors: FieldErrors<PlanDelDiaFormValues>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export function PlanDelDiaFormCard({
  tabActivo,
  zonas,
  isLoadingZonas,
  isCreating,
  register,
  errors,
  onSubmit,
}: PlanDelDiaFormCardProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5 lg:p-6 space-y-4">
      <h2 className="text-sm sm:text-base lg:text-lg font-bold text-warning">
        Agregar tarea extra
      </h2>

      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4">
          {/* Campo Tarea */}
          <div className="md:col-span-5 space-y-1.5">
            <label
              htmlFor="titulo"
              className="block text-xs font-medium text-muted-foreground"
            >
              Tarea
            </label>
            <input
              id="titulo"
              type="text"
              placeholder="Ej. Limpiar tras evento del salón"
              disabled={isCreating}
              {...register('titulo')}
              className="h-10 sm:h-11 w-full rounded-lg border border-border bg-input px-3 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
            />
            {errors.titulo && (
              <p className="text-xs text-destructive">
                {errors.titulo.message}
              </p>
            )}
          </div>

          {/* Campo Zona */}
          <div className="md:col-span-4 space-y-1.5">
            <label
              htmlFor="zonaId"
              className="block text-xs font-medium text-muted-foreground"
            >
              Zona
            </label>
            <select
              id="zonaId"
              disabled={isCreating || isLoadingZonas}
              {...register('zonaId')}
              className="h-10 sm:h-11 w-full rounded-lg border border-border bg-input px-3 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
            >
              {zonas.map((zona) => (
                <option key={zona.id} value={zona.id}>
                  {zona.nombre.replace('.', ' · ')}
                </option>
              ))}
            </select>
            {errors.zonaId && (
              <p className="text-xs text-destructive">
                {errors.zonaId.message}
              </p>
            )}
          </div>

          {/* Campo Hora límite (opcional) */}
          <div className="md:col-span-3 space-y-1.5">
            <label
              htmlFor="horaLimite"
              className="block text-xs font-medium text-muted-foreground"
            >
              Hora límite (opcional)
            </label>
            <input
              id="horaLimite"
              type="time"
              disabled={isCreating}
              onClick={(e) => e.currentTarget.showPicker?.()}
              {...register('horaLimite')}
              className="h-10 sm:h-11 w-full cursor-pointer rounded-lg border border-border bg-input px-3 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={isCreating || isLoadingZonas}
            className="inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-xs sm:text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isCreating && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>
              {tabActivo === 'hoy' ? 'Agregar a hoy' : 'Agregar a mañana'}
            </span>
          </button>
        </div>
      </form>
    </section>
  );
}
