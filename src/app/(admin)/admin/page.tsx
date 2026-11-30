'use client';

import { Loader2 } from 'lucide-react';
import { ModuloGuard } from '@/components/common/modulo-guard';
import { AdminResumenCard } from '@/components/admin/AdminResumenCard';
import { HoyPorPersonaCard } from '@/components/admin/HoyPorPersonaCard';
import { RegistroHoyCard } from '@/components/admin/RegistroHoyCard';
import { TareasCompletadasUsuariosCard } from '@/components/admin/TareasCompletadasUsuariosCard';
import { useAdminDashboardHook } from '@/hooks';

export default function AdminDashboardPage() {
  return (
    <ModuloGuard permission="TAREAS_ZONA_VER_CONSOLA_MANAGER">
      <AdminDashboardContent />
    </ModuloGuard>
  );
}

function AdminDashboardContent() {
  const { tarjetas, resumenUsuarios, registroHoy, isLoadingResumen, isLoading } =
    useAdminDashboardHook();

  if (isLoading) {
    return (
      <div className="flex min-h-[160px] items-center justify-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
        <span>Cargando resumen del día...</span>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-5 sm:gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tarjetas.map((tarjeta) => (
          <AdminResumenCard
            key={tarjeta.id}
            valor={tarjeta.valor}
            subtitulo={tarjeta.subtitulo}
          />
        ))}
      </div>

      <TareasCompletadasUsuariosCard
        items={resumenUsuarios}
        isLoading={isLoadingResumen}
      />

      <HoyPorPersonaCard
        items={resumenUsuarios}
        isLoading={isLoadingResumen}
      />

      <RegistroHoyCard tareas={registroHoy} />
    </div>
  );
}
