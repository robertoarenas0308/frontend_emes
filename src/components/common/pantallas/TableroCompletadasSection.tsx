'use client';

import { ChevronDown, ChevronRight } from 'lucide-react';
import { TareaFila } from '@/components/common/pantallas/TableroZonaSection';
import { TareaZonaItem } from '@/types';

interface TableroCompletadasSectionProps {
  tareas: TareaZonaItem[];
  abierto: boolean;
  onToggle: () => void;
}

export function TableroCompletadasSection({
  tareas,
  abierto,
  onToggle,
}: TableroCompletadasSectionProps) {
  return (
    <section className="pt-1">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        {abierto ? (
          <ChevronDown className="h-4 w-4" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
        <span>Completadas ({tareas.length})</span>
      </button>

      {abierto && tareas.length > 0 && (
        <div className="mt-2 space-y-2">
          {tareas.map((tarea) => (
            <TareaFila key={tarea.id} tarea={tarea} completada />
          ))}
        </div>
      )}
    </section>
  );
}
