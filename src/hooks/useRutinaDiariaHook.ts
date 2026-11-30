'use client';

import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { rutinaDiariaService, tableroService } from '@/services';
import { useAppStore } from '@/store';
import {
  CreatePlantillaRutinaDiariaPayload,
  PlantillaRutinaDiariaItem,
  RutinaDiariaZonaGrupo,
  UpdatePlantillaRutinaDiariaPayload,
  ZonaCatalogoItem,
} from '@/types';

export function useRutinaDiariaHook() {
  const queryClient = useQueryClient();
  const can = useAppStore((state) => state.can);
  const [modalOpen, setModalOpen] = useState(false);
  const [tareaAEditar, setTareaAEditar] =
    useState<PlantillaRutinaDiariaItem | null>(null);
  const [tareaAEliminar, setTareaAEliminar] =
    useState<PlantillaRutinaDiariaItem | null>(null);

  const zonasQuery = useQuery({
    queryKey: ['zonas', 'catalogo'],
    queryFn: () => tableroService.listarZonas(),
    staleTime: 5 * 60 * 1000,
  });

  const rutinaQuery = useQuery({
    queryKey: ['rutina-diaria', 'plantilla'],
    queryFn: () => rutinaDiariaService.listarPlantillaRutinaDiaria(),
    staleTime: 5 * 60 * 1000,
  });

  const zonasCatalogo: ZonaCatalogoItem[] = zonasQuery.data?.data || [];

  const gruposPorZona: RutinaDiariaZonaGrupo[] = useMemo(() => {
    const items = (rutinaQuery.data?.data || []).filter(
      (item) => item.activa !== false,
    );

    const mapa = new Map<string, RutinaDiariaZonaGrupo>();

    for (const item of items) {
      const zonaId = item.zonaId || item.zona?.id || 'sin-zona';
      const zonaNombre = item.zona?.nombre || 'Sin zona';
      const zonaOrden = item.zona?.orden ?? 999;

      if (!mapa.has(zonaId)) {
        mapa.set(zonaId, {
          zonaId,
          zonaNombre,
          zonaOrden,
          tareas: [],
        });
      }

      mapa.get(zonaId)!.tareas.push(item);
    }

    return Array.from(mapa.values())
      .sort(
        (a, b) =>
          a.zonaOrden - b.zonaOrden || a.zonaNombre.localeCompare(b.zonaNombre),
      )
      .map((grupo) => ({
        ...grupo,
        tareas: [...grupo.tareas].sort((a, b) => a.orden - b.orden),
      }));
  }, [rutinaQuery.data]);

  const cerrarModal = () => {
    setModalOpen(false);
    setTareaAEditar(null);
  };

  const abrirModalCrear = () => {
    setTareaAEditar(null);
    setModalOpen(true);
  };

  const abrirModalEditar = (tarea: PlantillaRutinaDiariaItem) => {
    setTareaAEditar(tarea);
    setModalOpen(true);
  };

  const crearMutation = useMutation({
    mutationFn: (payload: CreatePlantillaRutinaDiariaPayload) =>
      rutinaDiariaService.crearPlantillaRutinaDiaria(payload),
    onSuccess: () => {
      toast.success('Tarea agregada al catálogo de rutina diaria.');
      cerrarModal();
      queryClient.invalidateQueries({
        queryKey: ['rutina-diaria', 'plantilla'],
      });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        'No se pudo agregar la tarea al catálogo.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const actualizarMutation = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdatePlantillaRutinaDiariaPayload;
    }) => rutinaDiariaService.actualizarPlantillaRutinaDiaria(id, payload),
    onSuccess: () => {
      toast.success('Tarea de rutina diaria actualizada.');
      cerrarModal();
      queryClient.invalidateQueries({
        queryKey: ['rutina-diaria', 'plantilla'],
      });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        'No se pudo actualizar la tarea de rutina diaria.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const eliminarMutation = useMutation({
    mutationFn: (id: string) =>
      rutinaDiariaService.eliminarPlantillaRutinaDiaria(id),
    onSuccess: () => {
      toast.success('Tarea eliminada del catálogo de rutina diaria.');
      setTareaAEliminar(null);
      queryClient.invalidateQueries({
        queryKey: ['rutina-diaria', 'plantilla'],
      });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        'No se pudo eliminar la tarea de rutina diaria.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const guardarPlantilla = (
    payload: CreatePlantillaRutinaDiariaPayload,
    id?: string,
  ) => {
    if (id) {
      actualizarMutation.mutate({ id, payload });
    } else {
      crearMutation.mutate(payload);
    }
  };

  const confirmarEliminar = () => {
    if (!tareaAEliminar || eliminarMutation.isPending) return;
    eliminarMutation.mutate(tareaAEliminar.id);
  };

  return {
    gruposPorZona,
    zonasCatalogo,
    puedeCrear: can('PLANTILLA_RUTINA_DIARIA_CREAR'),
    puedeEditar: can('PLANTILLA_RUTINA_DIARIA_EDITAR'),
    puedeEliminar: can('PLANTILLA_RUTINA_DIARIA_ELIMINAR'),
    modalOpen,
    tareaAEditar,
    abrirModalCrear,
    abrirModalEditar,
    cerrarModal,
    guardarPlantilla,
    tareaAEliminar,
    solicitarEliminar: (tarea: PlantillaRutinaDiariaItem) =>
      setTareaAEliminar(tarea),
    cancelarEliminar: () => setTareaAEliminar(null),
    confirmarEliminar,
    isSaving: crearMutation.isPending || actualizarMutation.isPending,
    isDeleting: eliminarMutation.isPending,
    isLoading: rutinaQuery.isLoading,
  };
}
