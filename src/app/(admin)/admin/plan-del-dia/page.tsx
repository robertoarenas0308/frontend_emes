'use client';

import { Loader2 } from 'lucide-react';
import { ModuloGuard } from '@/components/common/modulo-guard';
import { ModalConfirmacion } from '@/components/common/modal';
import { PlanDelDiaFormCard } from '@/components/plan-del-dia/PlanDelDiaFormCard';
import { PlanDelDiaTabs } from '@/components/plan-del-dia/PlanDelDiaTabs';
import { PlanDelDiaZonaCard } from '@/components/plan-del-dia/PlanDelDiaZonaCard';
import { usePlanDelDiaHook } from '@/hooks';

export default function PlanDelDiaPage() {
  return (
    <ModuloGuard permission="PLAN_DEL_DIA_VER">
      <PlanDelDiaContent />
    </ModuloGuard>
  );
}

function PlanDelDiaContent() {
  const {
    tabActivo,
    cambiarTab,
    zonasCatalogo,
    zonasTablero,
    puedeEliminar,
    isLoadingZonas,
    isLoadingTablero,
    isCreating,
    isDeleting,
    isUpdatingTarea,
    tareaAEliminar,
    register,
    errors,
    onSubmit,
    solicitarEliminarTarea,
    cancelarEliminarTarea,
    confirmarEliminarTarea,
    handleReabrirTarea,
    handleMoverManana,
    handleCambiarZonaTarea,
    handleCambiarHoraTarea,
  } = usePlanDelDiaHook();

  return (
    <div className="flex w-full flex-col gap-5 sm:gap-6 lg:gap-7">
      <PlanDelDiaTabs tabActivo={tabActivo} onCambiarTab={cambiarTab} />

      <PlanDelDiaFormCard
        tabActivo={tabActivo}
        zonas={zonasCatalogo}
        isLoadingZonas={isLoadingZonas}
        isCreating={isCreating}
        register={register}
        errors={errors}
        onSubmit={onSubmit}
      />

      {isLoadingTablero ? (
        <div className="flex min-h-[160px] items-center justify-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          <span>
            Cargando tareas de {tabActivo === 'hoy' ? 'hoy' : 'mañana'}...
          </span>
        </div>
      ) : (
        <div className="flex flex-col gap-5 sm:gap-6">
          {zonasTablero.map((zona) => (
            <PlanDelDiaZonaCard
              key={zona.id}
              tabActivo={tabActivo}
              zona={zona}
              zonasCatalogo={zonasCatalogo}
              puedeEliminar={puedeEliminar}
              isDeleting={isDeleting || isUpdatingTarea}
              onReabrir={handleReabrirTarea}
              onMoverManana={handleMoverManana}
              onEliminar={solicitarEliminarTarea}
              onCambiarZona={handleCambiarZonaTarea}
              onCambiarHora={handleCambiarHoraTarea}
            />
          ))}
        </div>
      )}

      <ModalConfirmacion
        open={Boolean(tareaAEliminar)}
        onOpenChange={(open) => {
          if (!open) cancelarEliminarTarea();
        }}
        titulo="¿Estás seguro de eliminar esta tarea?"
        descripcion={
          tareaAEliminar
            ? `Se eliminará "${tareaAEliminar.titulo}" del Plan del día y del tablero operativo.`
            : undefined
        }
        textoConfirmar="Eliminar"
        textoCancelar="Cancelar"
        isLoading={isDeleting}
        onConfirm={confirmarEliminarTarea}
        onCancel={cancelarEliminarTarea}
      />
    </div>
  );
}
