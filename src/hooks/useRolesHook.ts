'use client';

import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useDebounce } from '@/hooks/useDebounce';
import { rolesService } from '@/services';
import { useAppStore } from '@/store';
import {
  CreateRolePayload,
  FilterField,
  ModuloConPermisos,
  RoleItem,
  UpdateRolePayload,
} from '@/types';

export function useRolesHook() {
  const queryClient = useQueryClient();
  const can = useAppStore((state) => state.can);

  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(10);
  const [filters, setFilters] = useState<Record<string, any>>({});
  const debounceQuery = useDebounce(filters, 500);

  const [modalOpen, setModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [roleAEditar, setRoleAEditar] = useState<RoleItem | null>(null);
  const [roleAEliminar, setRoleAEliminar] = useState<RoleItem | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filterFields = useMemo<FilterField[]>(() => {
    return [
      {
        key: 'q',
        label: 'Nombre o descripción del rol...',
        placeholder: 'Nombre o descripción del rol...',
        type: 'text',
      },
      {
        key: 'esSistema',
        label: 'Tipo de rol',
        type: 'select',
        options: [
          { label: 'Sistema', value: 'true' },
          { label: 'Personalizado', value: 'false' },
        ],
      },
    ];
  }, []);

  const handleFilterChange = (newValues: Record<string, any>) => {
    setFilters((prev) => {
      const updated = { ...prev, ...newValues };
      Object.keys(updated).forEach((key) => {
        if (
          updated[key] === undefined ||
          updated[key] === '' ||
          updated[key] === 'ALL'
        ) {
          delete updated[key];
        }
      });
      return updated;
    });
    setCurrentPage(1);
  };

  const handleFilterReset = () => {
    setFilters({});
    setCurrentPage(1);
  };

  const rolesQuery = useQuery({
    queryKey: ['roles', 'lista', currentPage, limit, debounceQuery],
    queryFn: () =>
      rolesService.listarRoles({
        page: currentPage,
        limit,
        search: debounceQuery,
      }),
  });

  const permisosQuery = useQuery({
    queryKey: ['roles', 'permisos'],
    queryFn: () => rolesService.listarPermisos(),
    staleTime: 5 * 60 * 1000,
  });

  const modulosConPermisos: ModuloConPermisos[] = useMemo(() => {
    return permisosQuery.data?.data || [];
  }, [permisosQuery.data]);

  const totalPermisos = useMemo(() => {
    return modulosConPermisos.reduce((acc, m) => acc + m.permisos.length, 0);
  }, [modulosConPermisos]);

  const cerrarModal = () => {
    setModalOpen(false);
    setRoleAEditar(null);
  };

  const abrirModalCrear = () => {
    setRoleAEditar(null);
    setModalOpen(true);
  };

  const abrirModalEditar = (rol: RoleItem) => {
    setRoleAEditar(rol);
    setModalOpen(true);
  };

  const crearMutation = useMutation({
    mutationFn: (payload: CreateRolePayload) => rolesService.crearRole(payload),
    onSuccess: () => {
      toast.success('Rol creado correctamente.');
      cerrarModal();
      queryClient.invalidateQueries({ queryKey: ['roles'] });
    },
    onError: (error: any) => {
      const msg = error?.response?.data?.message || 'No se pudo crear el rol.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const actualizarMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateRolePayload }) =>
      rolesService.actualizarRole(id, payload),
    onSuccess: () => {
      toast.success('Rol actualizado correctamente.');
      cerrarModal();
      queryClient.invalidateQueries({ queryKey: ['roles'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || 'No se pudo actualizar el rol.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const eliminarMutation = useMutation({
    mutationFn: (id: string) => rolesService.eliminarRole(id),
    onSuccess: () => {
      toast.success('Rol eliminado correctamente.');
      setRoleAEliminar(null);
      queryClient.invalidateQueries({ queryKey: ['roles'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || 'No se pudo eliminar el rol.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const guardarRole = (payload: CreateRolePayload, id?: string) => {
    if (id) {
      actualizarMutation.mutate({ id, payload });
    } else {
      crearMutation.mutate(payload);
    }
  };

  const confirmarEliminar = () => {
    if (!roleAEliminar || eliminarMutation.isPending) return;
    eliminarMutation.mutate(roleAEliminar.id);
  };

  const roles = rolesQuery.data?.data || [];
  const total = roles.length;
  const pageCount = Math.max(1, Math.ceil(total / limit));

  return {
    roles,
    total,
    limit,
    pageCount,
    modulosConPermisos,
    totalPermisos,
    filterFields,
    filters,
    handleFilterChange,
    handleFilterReset,
    currentPage,
    setCurrentPage,
    puedeCrear: mounted && can('ROLES_CREAR'),
    puedeEditar: mounted && can('ROLES_EDITAR'),
    puedeEliminar: mounted && can('ROLES_ELIMINAR'),
    modalOpen,
    roleAEditar,
    abrirModalCrear,
    abrirModalEditar,
    cerrarModal,
    guardarRole,
    roleAEliminar,
    solicitarEliminar: (rol: RoleItem) => setRoleAEliminar(rol),
    cancelarEliminar: () => setRoleAEliminar(null),
    confirmarEliminar,
    isLoading: rolesQuery.isLoading,
    isLoadingPermisos: permisosQuery.isLoading,
    isSaving: crearMutation.isPending || actualizarMutation.isPending,
    isDeleting: eliminarMutation.isPending,
  };
}
