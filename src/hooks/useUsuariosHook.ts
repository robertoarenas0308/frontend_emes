'use client';

import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useDebounce } from '@/hooks/useDebounce';
import { rolesService, tableroService, usuariosService } from '@/services';
import { useAppStore } from '@/store';
import {
  CreateUsuarioPayload,
  FilterField,
  RoleItem,
  UpdateUsuarioPayload,
  UsuarioItem,
  ZonaCatalogoItem,
} from '@/types';

export function useUsuariosHook() {
  const queryClient = useQueryClient();
  const can = useAppStore((state) => state.can);

  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(10);
  const [filters, setFilters] = useState<Record<string, any>>({});
  const debounceQuery = useDebounce(filters, 500);

  const [mounted, setMounted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [usuarioAEditar, setUsuarioAEditar] = useState<UsuarioItem | null>(
    null,
  );
  const [usuarioAEliminar, setUsuarioAEliminar] = useState<UsuarioItem | null>(
    null,
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const rolesQuery = useQuery({
    queryKey: ['usuarios', 'roles-catalogo'],
    queryFn: () => rolesService.listarRoles({ page: 1, limit: 100, search: {} }),
    staleTime: 5 * 60 * 1000,
  });

  const zonasQuery = useQuery({
    queryKey: ['zonas', 'catalogo'],
    queryFn: () => tableroService.listarZonas(),
    staleTime: 5 * 60 * 1000,
  });

  const rolesCatalogo: RoleItem[] = rolesQuery.data?.data || [];
  const zonasCatalogo: ZonaCatalogoItem[] = zonasQuery.data?.data || [];

  const filterFields = useMemo<FilterField[]>(() => {
    return [
      {
        key: 'q',
        label: 'Buscar por nombre, SSN o teléfono...',
        placeholder: 'Buscar por nombre, SSN o teléfono...',
        type: 'text',
      },
      {
        key: 'rolId',
        label: 'Rol',
        type: 'select',
        options: rolesCatalogo.map((r) => ({
          label: r.nombre,
          value: r.id,
        })),
      },
      {
        key: 'activo',
        label: 'Estado',
        type: 'select',
        options: [
          { label: 'Activo', value: 'true' },
          { label: 'Inactivo', value: 'false' },
        ],
      },
    ];
  }, [rolesCatalogo]);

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

  const usuariosQuery = useQuery({
    queryKey: ['usuarios', 'lista', currentPage, limit, debounceQuery],
    queryFn: () =>
      usuariosService.listarUsuarios({
        page: currentPage,
        limit,
        search: debounceQuery,
      }),
  });

  const cerrarModal = () => {
    setModalOpen(false);
    setUsuarioAEditar(null);
  };

  const abrirModalCrear = () => {
    setUsuarioAEditar(null);
    setModalOpen(true);
  };

  const abrirModalEditar = (usuario: UsuarioItem) => {
    setUsuarioAEditar(usuario);
    setModalOpen(true);
  };

  const crearMutation = useMutation({
    mutationFn: (payload: CreateUsuarioPayload) =>
      usuariosService.crearUsuario(payload),
    onSuccess: () => {
      toast.success('Usuario creado correctamente.');
      cerrarModal();
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || 'No se pudo crear el usuario.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const actualizarMutation = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateUsuarioPayload;
    }) => usuariosService.actualizarUsuario(id, payload),
    onSuccess: () => {
      toast.success('Usuario actualizado correctamente.');
      cerrarModal();
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || 'No se pudo actualizar el usuario.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const eliminarMutation = useMutation({
    mutationFn: (id: string) => usuariosService.eliminarUsuario(id),
    onSuccess: () => {
      toast.success('Usuario eliminado correctamente.');
      setUsuarioAEliminar(null);
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || 'No se pudo eliminar el usuario.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const guardarUsuario = (
    payload: CreateUsuarioPayload | UpdateUsuarioPayload,
    id?: string,
  ) => {
    if (id) {
      actualizarMutation.mutate({ id, payload });
    } else {
      crearMutation.mutate(payload as CreateUsuarioPayload);
    }
  };

  const confirmarEliminar = () => {
    if (!usuarioAEliminar || eliminarMutation.isPending) return;
    eliminarMutation.mutate(usuarioAEliminar.id);
  };

  const usuarios = usuariosQuery.data?.data || [];
  const total = usuarios.length;
  const pageCount = Math.max(1, Math.ceil(total / limit));

  return {
    usuarios,
    total,
    limit,
    pageCount,
    currentPage,
    setCurrentPage,
    rolesCatalogo,
    zonasCatalogo,
    filterFields,
    filters,
    handleFilterChange,
    handleFilterReset,
    puedeCrear: mounted && can('USUARIOS_CREAR'),
    modalOpen,
    usuarioAEditar,
    abrirModalCrear,
    abrirModalEditar,
    cerrarModal,
    guardarUsuario,
    usuarioAEliminar,
    solicitarEliminar: (usuario: UsuarioItem) => setUsuarioAEliminar(usuario),
    cancelarEliminar: () => setUsuarioAEliminar(null),
    confirmarEliminar,
    isLoading: usuariosQuery.isLoading,
    isSaving: crearMutation.isPending || actualizarMutation.isPending,
  };
}
