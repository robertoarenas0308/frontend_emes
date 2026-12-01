'use client';

import React from 'react';
import {
  useTable,
  flexRender,
  ColumnDef,
  TableMeta,
  RowData,
} from '@tanstack/react-table';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { AppTableMeta } from '@/types';

interface DataTableProps<TData extends RowData, TValue = any> {
  columns: ColumnDef<{}, TData, TValue>[];
  data: TData[];
  meta?: AppTableMeta<TData> | TableMeta<{}, TData>;
  isLoading?: boolean;
  minWidth?: string;
  // Paginación desde Servidor / API
  limit?: number;
  total?: number;
  pageCount?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  handleConfirmarDelete?: () => void;
  handleCancelarConfirmar?: () => void;
  modalConfirma?: boolean;
  descripcionConfirmacion?: string;
}

export default function CustomTable<TData extends RowData, TValue = any>({
  columns,
  data,
  meta,
  isLoading = false,
  minWidth,
  limit = 10,
  total = 0,
  pageCount = 0,
  currentPage = 1,
  onPageChange,
  handleConfirmarDelete,
  handleCancelarConfirmar,
  modalConfirma = false,
  descripcionConfirmacion,
}: DataTableProps<TData, TValue>) {
  const table = useTable<{}, TData>({
    _features: {},
    columns: columns as ColumnDef<{}, TData, unknown>[],
    data,
    meta: meta as TableMeta<{}, TData>,
  });

  const start = total === 0 ? 0 : (currentPage - 1) * limit + 1;
  const end = Math.min(currentPage * limit, total);
  const defaultConfirmationText =
    descripcionConfirmacion || '¿Estás seguro de realizar esta acción?';

  return (
    <>
      {/* Contenedor de la Tabla Shadcn / Radix */}
      <div className="relative w-full rounded-xl border border-border bg-card overflow-hidden space-y-0">
        {isLoading && (
          <div className="absolute inset-0 bg-background/60 flex items-center justify-center z-10 backdrop-blur-[1px]">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        )}

        {/* Wrapper con scroll horizontal fluido para móviles */}
        <div className="w-full overflow-x-auto">
          <Table className={`w-full ${minWidth || 'min-w-[600px]'}`}>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className={`text-center align-middle ${minWidth?.includes('full') ? 'px-2 py-2 text-xs' : 'px-4 py-3'}`}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getAllCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={`text-center align-middle ${minWidth?.includes('full') ? 'px-2 py-2 text-xs' : 'px-4 py-3'}`}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center text-xs text-muted-foreground align-middle"
                  >
                    No hay datos disponibles.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Modal para la confirmación de eliminación de datos */}
        <AlertDialog open={modalConfirma}>
          <AlertDialogContent className="max-w-[95vw] sm:max-w-lg border-border bg-card text-foreground">
            <AlertDialogHeader>
              <AlertDialogTitle>Confirmar acción</AlertDialogTitle>
              <AlertDialogDescription className="text-muted-foreground">
                {defaultConfirmationText}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => handleCancelarConfirmar?.()}>
                Cancelar
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => handleConfirmarDelete?.()}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Eliminar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Paginador desde Servidor / API */}
        {onPageChange && currentPage > 0 && pageCount > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 px-4 sm:px-5 py-3 border-t border-border bg-muted/20 text-xs">
            <p className="text-muted-foreground font-normal tracking-wide text-center sm:text-left">
              {start}-{end} de <span className="font-semibold text-primary">{total}</span>
            </p>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">
                {currentPage} / {pageCount}
              </span>
              <button
                type="button"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="p-1 rounded text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= pageCount}
                className="p-1 rounded text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
