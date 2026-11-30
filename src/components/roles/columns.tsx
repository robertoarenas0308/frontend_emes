'use client';

import { ColumnDef, createColumnHelper } from '@tanstack/react-table';
import { KeyRound, Pencil, Trash2 } from 'lucide-react';
import { useAppStore } from '@/store';
import { AppTableMeta, RoleItem } from '@/types';

const columnHelper = createColumnHelper<{}, RoleItem>();

function RoleAccionesCell({
  rol,
  meta,
}: {
  rol: RoleItem;
  meta?: AppTableMeta<RoleItem>;
}) {
  const can = useAppStore((state) => state.can);
  const puedeEditar = can('ROLES_EDITAR');
  const puedeEliminar = can('ROLES_ELIMINAR');

  if (!puedeEditar && !puedeEliminar) {
    return null;
  }

  return (
    <div className="inline-flex items-center justify-end gap-1.5">
      {puedeEditar && (
        <button
          type="button"
          onClick={() => meta?.onEdit?.(rol)}
          title="Editar rol"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
      )}
      {puedeEliminar && !rol.esSistema && (
        <button
          type="button"
          onClick={() => meta?.onDelete?.(rol)}
          title="Eliminar rol"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:border-destructive-border hover:bg-destructive-surface hover:text-destructive"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export const rolesColumns: ColumnDef<{}, RoleItem, any>[] = [
  columnHelper.display({
    id: 'index',
    header: () => <span>ID</span>,
    cell: (info) => (
      <span className="font-mono text-xs text-muted-foreground">
        #{info.row.index + 1}
      </span>
    ),
  }),

  columnHelper.accessor('nombre', {
    header: () => <span>Nombre del rol</span>,
    cell: ({ row }) => {
      const rol = row.original;
      return (
        <div className="flex items-center justify-center gap-2">
          <span className="font-semibold text-foreground">{rol.nombre}</span>
          {rol.esSistema && (
            <span className="rounded border border-primary/40 bg-primary/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
              SYSTEM
            </span>
          )}
        </div>
      );
    },
  }),

  columnHelper.accessor('descripcion', {
    header: () => <span>Descripción</span>,
    cell: ({ row }) => (
      <span className="text-xs sm:text-sm text-muted-foreground">
        {row.original.descripcion || '—'}
      </span>
    ),
  }),

  columnHelper.display({
    id: 'permisos',
    header: () => <span>Permisos</span>,
    cell: ({ row }) => {
      const rol = row.original;
      const permisosCount =
        rol._count?.permisos ?? rol.permisos?.length ?? 0;

      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-foreground">
          <KeyRound className="h-3 w-3 text-warning" />
          {permisosCount}
        </span>
      );
    },
  }),

  columnHelper.display({
    id: 'usuarios',
    header: () => <span>Usuarios</span>,
    cell: ({ row }) => (
      <span className="text-xs sm:text-sm text-muted-foreground">
        {row.original._count?.usuarios ?? 0}
      </span>
    ),
  }),

  columnHelper.accessor('activo', {
    header: () => <span>Estado</span>,
    cell: ({ row }) => {
      const activo = row.original.activo ?? true;
      return (
        <span
          className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-medium ${
            activo
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500'
              : 'border-destructive-border bg-destructive-surface text-destructive'
          }`}
        >
          {activo ? 'Activo' : 'Inactivo'}
        </span>
      );
    },
  }),

  columnHelper.display({
    id: 'acciones',
    header: () => <span>Acciones</span>,
    cell: ({ row, table }) => (
      <RoleAccionesCell
        rol={row.original}
        meta={table.options.meta as AppTableMeta<RoleItem>}
      />
    ),
  }),
];
