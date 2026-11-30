'use client';

import { Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ModalConfirmacionProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  titulo?: string;
  descripcion?: string;
  textoConfirmar?: string;
  textoCancelar?: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel?: () => void;
}

export function ModalConfirmacion({
  open,
  onOpenChange,
  titulo = '¿Estás seguro de eliminar?',
  descripcion = 'Esta acción eliminará el registro de forma permanente y no se puede deshacer.',
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
  isLoading = false,
  onConfirm,
  onCancel,
}: ModalConfirmacionProps) {
  const handleCancel = () => {
    if (isLoading) return;
    onCancel?.();
    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isLoading) {
          onOpenChange(nextOpen);
        }
      }}
    >
      <DialogContent className="border-border bg-card text-foreground sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-base sm:text-lg font-bold text-foreground">
            {titulo}
          </DialogTitle>
          {descripcion && (
            <DialogDescription className="text-xs sm:text-sm text-muted-foreground">
              {descripcion}
            </DialogDescription>
          )}
        </DialogHeader>

        <DialogFooter className="mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={isLoading}
            onClick={handleCancel}
            className="inline-flex h-9 sm:h-10 items-center justify-center rounded-lg border border-border bg-secondary px-4 text-xs sm:text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
          >
            {textoCancelar}
          </button>

          <button
            type="button"
            disabled={isLoading}
            onClick={onConfirm}
            className="inline-flex h-9 sm:h-10 items-center justify-center gap-2 rounded-lg bg-destructive px-4 text-xs sm:text-sm font-semibold text-destructive-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{textoConfirmar}</span>
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
