'use client';

import { Plus } from 'lucide-react';
import { ModuloGuard } from '@/components/common/modulo-guard';
import { ModalConfirmacion } from '@/components/common/modal';
import { AgregarRutinaDiariaModal } from '@/components/rutina-diaria/AgregarRutinaDiariaModal';
import { PlantillaRutinaDiariaCard } from '@/components/rutina-diaria/PlantillaRutinaDiariaCard';
import { useRutinaDiariaHook } from '@/hooks';

export default function RutinaDiariaPage() {
  return (
    <ModuloGuard permission="PLANTILLA_RUTINA_DIARIA_VER">
      <RutinaDiariaContent />
    </ModuloGuard>
  );
}

function RutinaDiariaContent() {
  const {
    gruposPorZona,
    zonasCatalogo,
    puedeCrear,
    puedeEditar,
    puedeEliminar,
    modalOpen,
    tareaAEditar,
    abrirModalCrear,
    abrirModalEditar,
    cerrarModal,
    guardarPlantilla,
    tareaAEliminar,
    solicitarEliminar,
    cancelarEliminar,
    confirmarEliminar,
    isSaving,
    isDeleting,
    isLoading,
  } = useRutinaDiariaHook();

  return (
    <div className="flex w-full flex-col gap-4 sm:gap-5">
      {puedeCrear && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={abrirModalCrear}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-secondary px-3.5 text-xs sm:text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Plus className="h-4 w-4" />
            <span>Agregar a catálogo</span>
          </button>
        </div>
      )}

      <PlantillaRutinaDiariaCard
        gruposPorZona={gruposPorZona}
        isLoading={isLoading}
        puedeEditar={puedeEditar}
        puedeEliminar={puedeEliminar}
        isDeleting={isDeleting}
        onEditar={abrirModalEditar}
        onEliminar={solicitarEliminar}
      />

      <AgregarRutinaDiariaModal
        isOpen={modalOpen}
        onClose={cerrarModal}
        zonasCatalogo={zonasCatalogo}
        tareaAEditar={tareaAEditar}
        isSubmitting={isSaving}
        onGuardar={guardarPlantilla}
      />

      <ModalConfirmacion
        open={Boolean(tareaAEliminar)}
        onOpenChange={(open) => {
          if (!open) cancelarEliminar();
        }}
        titulo="¿Estás seguro de eliminar esta tarea?"
        descripcion={
          tareaAEliminar
            ? `Se eliminará "${tareaAEliminar.titulo}" del catálogo de rutina diaria.`
            : undefined
        }
        textoConfirmar="Eliminar"
        textoCancelar="Cancelar"
        isLoading={isDeleting}
        onConfirm={confirmarEliminar}
        onCancel={cancelarEliminar}
      />
    </div>
  );
}
