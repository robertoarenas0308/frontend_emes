'use client';

import { Plus } from 'lucide-react';
import { ModuloGuard } from '@/components/common/modulo-guard';
import CustomTable from '@/components/ui/custom-table';
import FiltrosDinamicos from '@/components/ui/filtros-dinamicos';
import { usuariosColumns } from '@/components/usuarios/columns';
import { UsuarioFormModal } from '@/components/usuarios/UsuarioFormModal';
import { useUsuariosHook } from '@/hooks';
import { UsuarioItem } from '@/types';

export default function UsuariosPage() {
  return (
    <ModuloGuard permission="USUARIOS_VER">
      <UsuariosContent />
    </ModuloGuard>
  );
}

function UsuariosContent() {
  const {
    usuarios,
    total,
    limit,
    pageCount,
    currentPage,
    setCurrentPage,
    rolesCatalogo,
    zonasCatalogo,
    filterFields,
    filters,
    handleFilterChange,
    handleFilterReset,
    puedeCrear,
    modalOpen,
    usuarioAEditar,
    abrirModalCrear,
    abrirModalEditar,
    cerrarModal,
    guardarUsuario,
    usuarioAEliminar,
    solicitarEliminar,
    cancelarEliminar,
    confirmarEliminar,
    isLoading,
    isSaving,
  } = useUsuariosHook();

  return (
    <div className="flex w-full flex-col gap-4 sm:gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
            Usuarios
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Administra los usuarios operativos, su rol y zona asignada.
          </p>
        </div>

        {puedeCrear && (
          <button
            type="button"
            onClick={abrirModalCrear}
            className="inline-flex h-9 items-center gap-2 self-start rounded-lg bg-primary px-4 text-xs sm:text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:self-auto"
          >
            <Plus className="h-4 w-4" />
            <span>Crear usuario</span>
          </button>
        )}
      </div>

      <FiltrosDinamicos
        fields={filterFields}
        values={filters}
        onChange={handleFilterChange}
        onReset={handleFilterReset}
      />

      <CustomTable<UsuarioItem, any>
        data={usuarios}
        columns={usuariosColumns}
        isLoading={isLoading}
        limit={limit}
        total={total}
        pageCount={pageCount}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        meta={{
          onEdit: abrirModalEditar,
          onDelete: solicitarEliminar,
        }}
        modalConfirma={Boolean(usuarioAEliminar)}
        descripcionConfirmacion={
          usuarioAEliminar
            ? `Se eliminará el usuario "${usuarioAEliminar.nombre}" de forma permanente.`
            : undefined
        }
        handleConfirmarDelete={confirmarEliminar}
        handleCancelarConfirmar={cancelarEliminar}
      />

      <UsuarioFormModal
        isOpen={modalOpen}
        onClose={cerrarModal}
        rolesCatalogo={rolesCatalogo}
        zonasCatalogo={zonasCatalogo}
        usuarioAEditar={usuarioAEditar}
        isSubmitting={isSaving}
        onGuardar={guardarUsuario}
      />
    </div>
  );
}
