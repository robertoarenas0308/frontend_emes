'use client';

import { Loader2 } from 'lucide-react';
import { TareaZonaItem, UsuarioOperativoItem } from '@/types';

interface TableroCompletarModalProps {
  tarea: TareaZonaItem | null;
  zonaNombre: string;
  usuarios: UsuarioOperativoItem[];
  isLoadingUsuarios?: boolean;
  onSelectUsuario: (usuario: UsuarioOperativoItem) => void;
  onClose: () => void;
}

export function TableroCompletarModal({
  tarea,
  zonaNombre,
  usuarios,
  isLoadingUsuarios = false,
  onSelectUsuario,
  onClose,
}: TableroCompletarModalProps) {
  if (!tarea) return null;

  const tituloEquipo = zonaNombre.toLowerCase().includes('compartidas')
    ? 'EQUIPO COMPARTIDO'
    : `EQUIPO ${zonaNombre.split('.')[0].toUpperCase()}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/75 px-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-quien-hizo-titulo"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md sm:max-w-lg rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-2xl"
      >
        <h2
          id="modal-quien-hizo-titulo"
          className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground"
        >
          ¿Quién hizo esta tarea?
        </h2>

        <p className="mt-1 text-sm sm:text-base text-muted-foreground">
          {tarea.titulo}
        </p>

        <div className="mt-5">
          <p className="mb-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {tituloEquipo}
          </p>

          {isLoadingUsuarios ? (
            <div className="flex items-center gap-2 py-3 text-xs sm:text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span>Cargando equipo...</span>
            </div>
          ) : usuarios.length === 0 ? (
            <p className="py-2 text-xs sm:text-sm text-muted-foreground">
              No hay usuarios operativos disponibles para esta zona.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {usuarios.map((usuario) => (
                <button
                  key={usuario.id}
                  type="button"
                  onClick={() => onSelectUsuario(usuario)}
                  className="rounded-full border border-border bg-secondary px-5 py-2.5 text-sm sm:text-base font-bold text-foreground transition-colors hover:border-primary/60 hover:bg-muted active:scale-[0.98]"
                >
                  {usuario.nombre}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
