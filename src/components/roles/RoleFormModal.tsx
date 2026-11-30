'use client';

import { useEffect, useMemo, useState } from 'react';
import { Layers, Loader2, Search } from 'lucide-react';
import CustomModal from '@/components/ui/custom-modal';
import { CreateRolePayload, ModuloConPermisos, RoleItem } from '@/types';

interface RoleFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  modulosConPermisos: ModuloConPermisos[];
  totalPermisos: number;
  roleAEditar?: RoleItem | null;
  isLoadingPermisos: boolean;
  isSubmitting: boolean;
  onGuardar: (payload: CreateRolePayload, id?: string) => void;
}

export function RoleFormModal({
  isOpen,
  onClose,
  modulosConPermisos,
  totalPermisos,
  roleAEditar = null,
  isLoadingPermisos,
  isSubmitting,
  onGuardar,
}: RoleFormModalProps) {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [activo, setActivo] = useState(true);
  const [permisosIds, setPermisosIds] = useState<string[]>([]);
  const [filtroPermiso, setFiltroPermiso] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    setFiltroPermiso('');
    if (roleAEditar) {
      setNombre(roleAEditar.nombre || '');
      setDescripcion(roleAEditar.descripcion || '');
      setActivo(roleAEditar.activo ?? true);
      const ids = (roleAEditar.permisos || [])
        .map((p) => p.permisoId || p.permiso?.id)
        .filter((id): id is string => Boolean(id));
      setPermisosIds(ids);
    } else {
      setNombre('');
      setDescripcion('');
      setActivo(true);
      setPermisosIds([]);
    }
  }, [isOpen, roleAEditar]);

  const modulosFiltrados = useMemo(() => {
    const q = filtroPermiso.trim().toLowerCase();
    if (!q) return modulosConPermisos;

    return modulosConPermisos
      .map((mod) => {
        const modMatch = mod.nombre.toLowerCase().includes(q);
        if (modMatch) return mod;
        const permisosMatch = mod.permisos.filter(
          (p) =>
            p.nombre.toLowerCase().includes(q) ||
            p.codigo.toLowerCase().includes(q),
        );
        if (permisosMatch.length === 0) return null;
        return { ...mod, permisos: permisosMatch };
      })
      .filter((m): m is ModuloConPermisos => m !== null);
  }, [modulosConPermisos, filtroPermiso]);

  const togglePermiso = (permisoId: string) => {
    setPermisosIds((prev) =>
      prev.includes(permisoId)
        ? prev.filter((id) => id !== permisoId)
        : [...prev, permisoId],
    );
  };

  const toggleModulo = (modulo: ModuloConPermisos) => {
    const idsModulo = modulo.permisos.map((p) => p.id);
    const todosSeleccionados = idsModulo.every((id) =>
      permisosIds.includes(id),
    );

    if (todosSeleccionados) {
      setPermisosIds((prev) => prev.filter((id) => !idsModulo.includes(id)));
    } else {
      setPermisosIds((prev) => Array.from(new Set([...prev, ...idsModulo])));
    }
  };

  const toggleTodos = () => {
    const todosIds = modulosConPermisos.flatMap((m) =>
      m.permisos.map((p) => p.id),
    );
    if (permisosIds.length === todosIds.length) {
      setPermisosIds([]);
    } else {
      setPermisosIds(todosIds);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) return;

    onGuardar(
      {
        nombre: nombre.trim(),
        ...(descripcion.trim() ? { descripcion: descripcion.trim() } : {}),
        ...(roleAEditar ? { activo } : {}),
        permisosIds,
      },
      roleAEditar?.id,
    );
  };

  return (
    <CustomModal
      isOpen={isOpen}
      closeModal={onClose}
      classW="sm:max-w-3xl"
      title={roleAEditar ? 'Editar rol' : 'Crear nuevo rol'}
      description="Define el rol y selecciona los permisos asignados por cada módulo funcional."
    >
      <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-background/40 p-3.5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rol-nombre"
              className="text-xs font-medium text-muted-foreground"
            >
              Nombre del rol *
            </label>
            <input
              id="rol-nombre"
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. SUPERVISOR_COCINA"
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rol-descripcion"
              className="text-xs font-medium text-muted-foreground"
            >
              Descripción
            </label>
            <input
              id="rol-descripcion"
              type="text"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Ej. Supervisión operativa de cocina"
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>

          {roleAEditar && (
            <label className="sm:col-span-2 flex cursor-pointer items-center gap-2 pt-1 text-sm text-foreground">
              <input
                type="checkbox"
                checked={activo}
                onChange={(e) => setActivo(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
              <span>Rol activo</span>
            </label>
          )}
        </div>

        {/* Barra de resumen y búsqueda de permisos */}
        <div className="flex flex-col gap-2.5 rounded-xl border border-border bg-background/40 p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
            <span>Permisos asignados:</span>
            <span className="rounded-md border border-primary/40 bg-primary/15 px-2 py-0.5 font-mono text-xs text-primary">
              {permisosIds.length} / {totalPermisos}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-56">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={filtroPermiso}
                onChange={(e) => setFiltroPermiso(e.target.value)}
                placeholder="Filtrar permisos o módulos..."
                className="h-8 w-full rounded-lg border border-border bg-input pl-8 pr-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={toggleTodos}
              className="h-8 shrink-0 rounded-lg border border-border bg-secondary px-2.5 text-xs font-medium text-primary transition-colors hover:bg-muted"
            >
              {permisosIds.length === totalPermisos && totalPermisos > 0
                ? 'Quitar todos'
                : 'Seleccionar todo'}
            </button>
          </div>
        </div>

        {/* Lista agrupada por módulos */}
        <div className="flex max-h-[340px] flex-col gap-3 overflow-y-auto pr-1">
          {isLoadingPermisos ? (
            <div className="flex min-h-[120px] items-center justify-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span>Cargando permisos...</span>
            </div>
          ) : (
            modulosFiltrados.map((modulo, idx) => {
              const idsModulo = modulo.permisos.map((p) => p.id);
              const seleccionadosModulo = idsModulo.filter((id) =>
                permisosIds.includes(id),
              ).length;
              const todosModulo =
                idsModulo.length > 0 &&
                seleccionadosModulo === idsModulo.length;

              return (
                <div
                  key={modulo.id}
                  className="rounded-xl border border-border bg-background/30 p-3"
                >
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-primary" />
                      <span className="text-xs font-bold uppercase tracking-wide text-foreground">
                        {String(idx + 1).padStart(2, '0')} · {modulo.nombre}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        ({seleccionadosModulo}/{idsModulo.length})
                      </span>
                    </div>

                    <label className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
                      <input
                        type="checkbox"
                        checked={todosModulo}
                        onChange={() => toggleModulo(modulo)}
                        className="h-3.5 w-3.5 accent-primary"
                      />
                      <span>Seleccionar módulo</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {modulo.permisos.map((permiso) => {
                      const checked = permisosIds.includes(permiso.id);
                      return (
                        <label
                          key={permiso.id}
                          className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs transition-colors hover:bg-muted/50"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => togglePermiso(permiso.id)}
                              className="h-3.5 w-3.5 shrink-0 accent-primary"
                            />
                            <div className="flex flex-col min-w-0">
                              <span className="font-medium text-foreground truncate">
                                {permiso.nombre}
                              </span>
                              <span className="font-mono text-[10px] text-muted-foreground truncate">
                                {permiso.codigo}
                              </span>
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="h-9 rounded-lg border border-border bg-secondary px-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSubmitting || !nombre.trim()}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{roleAEditar ? 'Guardar cambios' : 'Crear rol'}</span>
          </button>
        </div>
      </form>
    </CustomModal>
  );
}
