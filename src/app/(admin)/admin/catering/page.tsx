'use client';

import { Plus } from 'lucide-react';
import { ModuloGuard } from '@/components/common/modulo-guard';
import { AgregarPasoCateringModal } from '@/components/catering/AgregarPasoCateringModal';
import { CateringsProgramadosCard } from '@/components/catering/CateringsProgramadosCard';
import { EditarCateringModal } from '@/components/catering/EditarCateringModal';
import { ProgramarCateringCard } from '@/components/catering/ProgramarCateringCard';
import { ModalConfirmacion } from '@/components/common/modal';
import { useCateringHook } from '@/hooks';

export default function CateringPage() {
  return (
    <ModuloGuard permission="PEDIDOS_CATERING_VER">
      <CateringContent />
    </ModuloGuard>
  );
}

function CateringContent() {
  const {
    cliente,
    setCliente,
    dia,
    setDia,
    horaSalida,
    setHoraSalida,
    zonasCatalogo,
    tareasLista,
    cambiarZonaPaso,
    modalPasoOpen,
    setModalPasoOpen,
    agregarPasoTemporal,
    eliminarPasoTemporal,
    guardarEnCatalogo,
    guardandoCatalogoId,
    puedeCrearPlantilla,
    pedidosProgramados,
    isLoadingPedidos,
    puedeEditarCatering,
    puedeEliminarCatering,
    cateringAEditar,
    abrirEditarCatering,
    cerrarEditarCatering,
    actualizarZonaTareaCatering,
    actualizarHoraTareaCatering,
    actualizarNombreCatering,
    isUpdatingTareaCatering,
    cateringAEliminar,
    solicitarEliminarCatering,
    cancelarEliminarCatering,
    confirmarEliminarCatering,
    isDeletingCatering,
    isLoading,
    isSubmitting,
    handleSubmit,
  } = useCateringHook();

  return (
    <div className="flex w-full flex-col gap-5 sm:gap-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setModalPasoOpen(true)}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-secondary px-3.5 text-xs sm:text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Plus className="h-4 w-4" />
          <span>Agregar tarea</span>
        </button>
      </div>

      <ProgramarCateringCard
        cliente={cliente}
        onClienteChange={setCliente}
        dia={dia}
        onDiaChange={setDia}
        horaSalida={horaSalida}
        onHoraSalidaChange={setHoraSalida}
        zonasCatalogo={zonasCatalogo}
        tareasLista={tareasLista}
        onCambiarZonaPaso={cambiarZonaPaso}
        onEliminarPasoTemporal={eliminarPasoTemporal}
        onGuardarEnCatalogo={guardarEnCatalogo}
        guardandoCatalogoId={guardandoCatalogoId}
        puedeCrearPlantilla={puedeCrearPlantilla}
        isLoading={isLoading}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
      />

      <CateringsProgramadosCard
        pedidos={pedidosProgramados}
        isLoading={isLoadingPedidos}
        puedeEditar={puedeEditarCatering}
        puedeEliminar={puedeEliminarCatering}
        isDeleting={isDeletingCatering}
        onEditar={abrirEditarCatering}
        onEliminar={solicitarEliminarCatering}
      />

      <EditarCateringModal
        pedido={cateringAEditar}
        onClose={cerrarEditarCatering}
        zonasCatalogo={zonasCatalogo}
        isUpdating={isUpdatingTareaCatering}
        onGuardarNombre={actualizarNombreCatering}
        onCambiarZona={actualizarZonaTareaCatering}
        onCambiarHora={actualizarHoraTareaCatering}
      />

      <AgregarPasoCateringModal
        isOpen={modalPasoOpen}
        onClose={() => setModalPasoOpen(false)}
        zonasCatalogo={zonasCatalogo}
        onAgregar={agregarPasoTemporal}
      />

      <ModalConfirmacion
        open={Boolean(cateringAEliminar)}
        onOpenChange={(open) => {
          if (!open) cancelarEliminarCatering();
        }}
        titulo="¿Estás seguro de eliminar este catering?"
        descripcion={
          cateringAEliminar
            ? `Se eliminará el pedido de "${cateringAEliminar.nombreCliente}" y todas sus tareas asociadas.`
            : undefined
        }
        textoConfirmar="Eliminar"
        textoCancelar="Cancelar"
        isLoading={isDeletingCatering}
        onConfirm={confirmarEliminarCatering}
        onCancel={cancelarEliminarCatering}
      />
    </div>
  );
}
