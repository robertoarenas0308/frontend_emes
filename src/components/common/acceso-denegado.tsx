'use client';

import Link from 'next/link';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { useAppStore } from '@/store';

interface AccesoDenegadoProps {
  mensaje?: string;
}

export function AccesoDenegado({ mensaje }: AccesoDenegadoProps) {
  const can = useAppStore((state) => state.can);

  const panelUrl = can('TAREAS_ZONA_VER_CONSOLA_MANAGER')
    ? '/admin'
    : can('TAREAS_ZONA_VER_FRENTE')
      ? '/admin/frente'
      : can('TAREAS_ZONA_VER_COCINA')
        ? '/admin/cocina'
        : can('PLAN_DEL_DIA_VER')
          ? '/admin/plan-del-dia'
          : can('PLANTILLA_RUTINA_DIARIA_VER')
            ? '/admin/rutina-diaria'
            : '/';

  return (
    <div className="flex min-h-[60vh] flex-1 flex-col items-center justify-center p-6 text-center sm:p-8">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-destructive/20 bg-destructive/10 text-destructive shadow-sm">
        <ShieldAlert className="h-8 w-8" />
      </div>
      <h2 className="mb-2 text-xl font-bold text-foreground">
        Acceso Restringido
      </h2>
      <p className="mb-6 max-w-md text-sm text-muted-foreground">
        {mensaje ||
          'No tienes los permisos requeridos para acceder a esta sección del sistema.'}
      </p>
      <Link
        href={panelUrl}
        className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Volver al Panel Principal</span>
      </Link>
    </div>
  );
}
