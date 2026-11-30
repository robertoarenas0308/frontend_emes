'use client';

import { ColumnDef, createColumnHelper } from '@tanstack/react-table';
import { Pencil, Shield, Trash2 } from 'lucide-react';
import { useAppStore } from '@/store';
import { AppTableMeta, UsuarioItem } from '@/types';

const columnHelper = createColumnHelper<{}, UsuarioItem>();

function UsuarioAccionesCell({
  usuario,
  meta,
}: {
  usuario: UsuarioItem;
  meta?: AppTableMeta<UsuarioItem>;
}) {
  const can = useAppStore((state) => state.can);
  const puedeEditar = can('USUARIOS_EDITAR');
  const puedeEliminar = can('USUARIOS_ELIMINAR');

  if (!puedeEditar && !puedeEliminar) {
    return null;
  }

  return (
    <div className="inline-flex items-center justify-end gap-1.5">
      {puedeEditar && (
        <button
          type="button"
          onClick={() => meta?.onEdit?.(usuario)}
          title="Editar usuario"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
      )}
      {puedeEliminar && (
        <button
          type="button"
          onClick={() => meta?.onDelete?.(usuario)}
          title="Eliminar usuario"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:border-destructive-border hover:bg-destructive-surface hover:text-destructive"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export const usuariosColumns: ColumnDef<{}, UsuarioItem, any>[] = [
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
    header: () => <span>Nombre</span>,
    cell: ({ row }) => (
      <span className="font-semibold text-foreground">
        {row.original.nombre}
      </span>
    ),
  }),

  columnHelper.accessor('ssn', {
    header: () => <span>SSN / Documento</span>,
    cell: ({ row }) => (
      <span className="font-mono text-xs text-muted-foreground">
        {row.original.ssn}
      </span>
    ),
  }),

  columnHelper.accessor('telefono', {
    header: () => <span>Teléfono</span>,
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">
        {row.original.telefono || '—'}
      </span>
    ),
  }),

  columnHelper.display({
    id: 'rol',
    header: () => <span>Rol</span>,
    cell: ({ row }) => (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-foreground">
        <Shield className="h-3 w-3 text-primary" />
        {row.original.rol?.nombre || '—'}
      </span>
    ),
  }),

  columnHelper.display({
    id: 'zona',
    header: () => <span>Zona por defecto</span>,
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">
        {row.original.zonaPorDefecto?.nombre || '—'}
      </span>
    ),
  }),

  columnHelper.accessor('activo', {
    header: () => <span>Estado</span>,
    cell: ({ row }) => (
      <span
        className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-medium ${
          row.original.activo
            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500'
            : 'border-destructive-border bg-destructive-surface text-destructive'
        }`}
      >
        {row.original.activo ? 'Activo' : 'Inactivo'}
      </span>
    ),
  }),

  columnHelper.display({
    id: 'acciones',
    header: () => <span>Acciones</span>,
    cell: ({ row, table }) => (
      <UsuarioAccionesCell
        usuario={row.original}
        meta={table.options.meta as AppTableMeta<UsuarioItem>}
      />
    ),
  }),
];
