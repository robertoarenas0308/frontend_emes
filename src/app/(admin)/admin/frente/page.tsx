'use client';

import { AlertCircle, Loader2 } from 'lucide-react';
import { ModuloGuard } from '@/components/common/modulo-guard';
import {
  TableroCompletadasSection,
  TableroCompletarModal,
  TableroHeader,
  TableroMasTardeSection,
  TableroZonaSection,
} from '@/components/common/pantallas';
import { useFrenteHook } from '@/hooks';
import { cn } from '@/lib/utils';

export default function FrentePage() {
  return (
    <ModuloGuard permission="TAREAS_ZONA_VER_FRENTE">
      <FrenteContent />
    </ModuloGuard>
  );
}

function FrenteContent() {
  const {
    fechaFormateada,
    resumen,
    zonas,
    tareasCompletadas,
    completadasAbierto,
    toggleCompletadas,
    tareasMasTarde,
    masTardeAbierto,
    toggleMasTarde,
    puedeVerMasTarde,
    tareaSeleccionada,
    zonaNombreModal,
    usuariosParaModal,
    isLoadingUsuarios,
    abrirModalCompletar,
    cerrarModalCompletar,
    handleSeleccionarUsuario,
    isLoading,
    isError,
  } = useFrenteHook();

  const zonasPrincipales = zonas.filter(
    (z) => !z.nombre.toLowerCase().includes('compartidas'),
  );
  const zonasCompartidas = zonas.filter((z) =>
    z.nombre.toLowerCase().includes('compartidas'),
  );

  return (
    <div className="flex w-full flex-col gap-5 sm:gap-6 lg:gap-8">
      <TableroHeader
        titulo="FRENTE"
        fechaFormateada={fechaFormateada}
        resumen={resumen}
      />

      {isLoading ? (
        <div className="flex min-h-[240px] items-center justify-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          <span>Cargando tablero de Frente...</span>
        </div>
      ) : isError ? (
        <div className="flex items-center gap-2.5 rounded-xl border border-destructive-border bg-destructive-surface px-4 py-3 text-xs sm:text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>
            No se pudo cargar el tablero de Frente. Verifica tu conexión o sesión.
          </span>
        </div>
      ) : zonas.length === 0 ? (
        <div className="rounded-xl border border-border bg-card px-4 py-8 text-center text-sm text-muted-foreground">
          No hay tareas programadas para Frente el día de hoy.
        </div>
      ) : (
        <div className="flex flex-col gap-6 sm:gap-8">
          <div
            className={cn(
              'grid gap-6 sm:gap-8',
              zonasPrincipales.length > 1
                ? 'grid-cols-1 lg:grid-cols-2'
                : 'grid-cols-1',
            )}
          >
            {zonasPrincipales.map((zona) => (
              <TableroZonaSection
                key={zona.id}
                zona={zona}
                onSelectTarea={abrirModalCompletar}
              />
            ))}
          </div>

          {puedeVerMasTarde && (
            <TableroMasTardeSection
              tareas={tareasMasTarde}
              abierto={masTardeAbierto}
              onToggle={toggleMasTarde}
              onSelectTarea={abrirModalCompletar}
            />
          )}

          {zonasCompartidas.map((zona) => (
            <TableroZonaSection
              key={zona.id}
              zona={zona}
              onSelectTarea={abrirModalCompletar}
            />
          ))}

          <TableroCompletadasSection
            tareas={tareasCompletadas}
            abierto={completadasAbierto}
            onToggle={toggleCompletadas}
          />
        </div>
      )}

      <TableroCompletarModal
        tarea={tareaSeleccionada}
        zonaNombre={zonaNombreModal}
        usuarios={usuariosParaModal}
        isLoadingUsuarios={isLoadingUsuarios}
        onSelectUsuario={handleSeleccionarUsuario}
        onClose={cerrarModalCompletar}
      />
    </div>
  );
}
