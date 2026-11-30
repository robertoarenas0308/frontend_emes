'use client';

import { Plus } from 'lucide-react';
import { ModuloGuard } from '@/components/common/modulo-guard';
import { rolesColumns } from '@/components/roles/columns';
import { RoleFormModal } from '@/components/roles/RoleFormModal';
import CustomTable from '@/components/ui/custom-table';
import FiltrosDinamicos from '@/components/ui/filtros-dinamicos';
import { useRolesHook } from '@/hooks';
import { RoleItem } from '@/types';

export default function RolesPage() {
  return (
    <ModuloGuard permission="ROLES_VER">
      <RolesContent />
    </ModuloGuard>
  );
}

function RolesContent() {
  const {
    roles,
    total,
    limit,
    pageCount,
    currentPage,
    setCurrentPage,
    modulosConPermisos,
    totalPermisos,
    filterFields,
    filters,
    handleFilterChange,
    handleFilterReset,
    puedeCrear,
    modalOpen,
    roleAEditar,
    abrirModalCrear,
    abrirModalEditar,
    cerrarModal,
    guardarRole,
    roleAEliminar,
    solicitarEliminar,
    cancelarEliminar,
    confirmarEliminar,
    isLoading,
    isLoadingPermisos,
    isSaving,
  } = useRolesHook();

  return (
    <div className="flex w-full flex-col gap-4 sm:gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
            Roles
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Administra los roles del sistema y sus permisos por módulo.
          </p>
        </div>

        {puedeCrear && (
          <button
            type="button"
            onClick={abrirModalCrear}
            className="inline-flex h-9 items-center gap-2 self-start rounded-lg bg-primary px-4 text-xs sm:text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:self-auto"
          >
            <Plus className="h-4 w-4" />
            <span>Crear rol</span>
          </button>
        )}
      </div>

      <FiltrosDinamicos
        fields={filterFields}
        values={filters}
        onChange={handleFilterChange}
        onReset={handleFilterReset}
      />

      <CustomTable<RoleItem, any>
        data={roles}
        columns={rolesColumns}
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
        modalConfirma={Boolean(roleAEliminar)}
        descripcionConfirmacion={
          roleAEliminar
            ? `Se eliminará el rol "${roleAEliminar.nombre}" de forma permanente.`
            : undefined
        }
        handleConfirmarDelete={confirmarEliminar}
        handleCancelarConfirmar={cancelarEliminar}
      />

      <RoleFormModal
        isOpen={modalOpen}
        onClose={cerrarModal}
        modulosConPermisos={modulosConPermisos}
        totalPermisos={totalPermisos}
        roleAEditar={roleAEditar}
        isLoadingPermisos={isLoadingPermisos}
        isSubmitting={isSaving}
        onGuardar={guardarRole}
      />
    </div>
  );
}
