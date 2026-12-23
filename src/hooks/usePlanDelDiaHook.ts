'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/es';
import { toast } from 'sonner';
import { planDelDiaService, tableroService } from '@/services';
import { useAppStore } from '@/store';
import {
  createPlanDelDiaFormSchema,
  PlanDelDiaFormValues,
  PlanDelDiaTab,
  TareaZonaItem,
  ZonaCatalogoItem,
} from '@/types';

dayjs.locale('es');

export function usePlanDelDiaHook() {
  const queryClient = useQueryClient();
  const can = useAppStore((state) => state.can);
  const [tabActivo, setTabActivo] = useState<PlanDelDiaTab>('hoy');
  const [fechaBase, setFechaBase] = useState<Dayjs | null>(null);
  const [tareaAEliminar, setTareaAEliminar] = useState<TareaZonaItem | null>(
    null,
  );

  const form = useForm<PlanDelDiaFormValues>({
    resolver: zodResolver(createPlanDelDiaFormSchema),
    defaultValues: {
      titulo: '',
      zonaId: '',
      horaLimite: '',
      fechaServicio: '',
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = form;

  // Inicializar fecha base en el cliente para evitar error de hidratación en Next.js 16
  useEffect(() => {
    const hoy = dayjs();
    setFechaBase(hoy);
    setValue('fechaServicio', hoy.format('YYYY-MM-DD'), {
      shouldValidate: false,
    });
  }, [setValue]);

  const zonasQuery = useQuery({
    queryKey: ['zonas', 'catalogo'],
    queryFn: () => tableroService.listarZonas(),
    staleTime: 5 * 60 * 1000,
  });

  const zonasCatalogo: ZonaCatalogoItem[] = zonasQuery.data?.data || [];
  const zonaIdActual = watch('zonaId');

  // Seleccionar la primera zona por defecto cuando cargue el catálogo
  useEffect(() => {
    if (!zonaIdActual && zonasCatalogo.length > 0) {
      setValue('zonaId', zonasCatalogo[0].id, {
        shouldValidate: false,
      });
    }
  }, [zonaIdActual, zonasCatalogo, setValue]);

  const fechaSeleccionada = fechaBase
    ? tabActivo === 'hoy'
      ? fechaBase
      : fechaBase.add(1, 'day')
    : null;

  const fechaServicioStr = fechaSeleccionada
    ? fechaSeleccionada.format('YYYY-MM-DD')
    : '';

  const cambiarTab = (nuevoTab: PlanDelDiaTab) => {
    setTabActivo(nuevoTab);
    if (fechaBase) {
      const nuevaFecha =
        nuevoTab === 'hoy'
          ? fechaBase.format('YYYY-MM-DD')
          : fechaBase.add(1, 'day').format('YYYY-MM-DD');
      setValue('fechaServicio', nuevaFecha, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  };

  const tableroQuery = useQuery({
    queryKey: ['plan-del-dia', 'tablero', tabActivo, fechaServicioStr],
    queryFn: () =>
      planDelDiaService.obtenerTableroFecha(
        fechaServicioStr,
        fechaSeleccionada!.toISOString(),
      ),
    enabled: Boolean(fechaServicioStr),
  });

  const crearPlanDiaMutation = useMutation({
    mutationFn: (values: PlanDelDiaFormValues) =>
      planDelDiaService.crearPlanDia(values),
    onSuccess: () => {
      toast.success(
        tabActivo === 'hoy'
          ? 'Tarea extra agregada a hoy.'
          : 'Tarea extra agregada a mañana.',
      );
      setValue('titulo', '', { shouldValidate: false });
      setValue('horaLimite', '', { shouldValidate: false });
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['tablero'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || 'No se pudo agregar la tarea extra';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const onSubmit = handleSubmit((values) => {
    crearPlanDiaMutation.mutate(values);
  });

  const eliminarPlanDiaMutation = useMutation({
    mutationFn: (tarea: TareaZonaItem) => {
      if (tarea.planDelDiaId) {
        return planDelDiaService.eliminarPlanDia(tarea.planDelDiaId);
      }
      return planDelDiaService.eliminarTareaZona(tarea.id);
    },
    onSuccess: () => {
      toast.success('Tarea eliminada correctamente.');
      setTareaAEliminar(null);
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['tablero'] });
      queryClient.invalidateQueries({ queryKey: ['catering', 'pedidos'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || 'No se pudo eliminar la tarea';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const solicitarEliminarTarea = (tarea: TareaZonaItem) => {
    if (
      (!tarea.planDelDiaId && tarea.origen !== 'CATERING') ||
      tarea.estado === 'COMPLETADA'
    ) {
      return;
    }
    setTareaAEliminar(tarea);
  };

  const cancelarEliminarTarea = () => {
    if (eliminarPlanDiaMutation.isPending) return;
    setTareaAEliminar(null);
  };

  const confirmarEliminarTarea = () => {
    if (!tareaAEliminar || eliminarPlanDiaMutation.isPending) {
      return;
    }
    eliminarPlanDiaMutation.mutate(tareaAEliminar);
  };

  const reabrirMutation = useMutation({
    mutationFn: (tareaZonaId: string) =>
      planDelDiaService.reabrirTarea(tareaZonaId),
    onSuccess: () => {
      toast.success('Tarea reabierta');
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['tablero'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || 'No se pudo reabrir la tarea';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const moverMananaMutation = useMutation({
    mutationFn: (tareaZonaId: string) =>
      planDelDiaService.moverTareaManana(tareaZonaId),
    onSuccess: () => {
      toast.success('Tarea movida para mañana');
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['tablero'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        'No se pudo mover la tarea para mañana';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const handleReabrirTarea = (tarea: TareaZonaItem) => {
    if (reabrirMutation.isPending) return;
    reabrirMutation.mutate(tarea.id);
  };

  const handleMoverManana = (tarea: TareaZonaItem) => {
    if (moverMananaMutation.isPending) return;
    moverMananaMutation.mutate(tarea.id);
  };

  const actualizarZonaMutation = useMutation({
    mutationFn: ({
      tareaZonaId,
      zonaId,
    }: {
      tareaZonaId: string;
      zonaId: string;
    }) => planDelDiaService.actualizarZonaTarea(tareaZonaId, zonaId),
    onSuccess: () => {
      toast.success('Zona actualizada');
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['tablero'] });
      queryClient.invalidateQueries({ queryKey: ['admin'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || 'No se pudo actualizar la zona';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const actualizarHoraMutation = useMutation({
    mutationFn: ({
      tareaZonaId,
      horaLimite,
    }: {
      tareaZonaId: string;
      horaLimite: string | null;
    }) => planDelDiaService.actualizarHoraTarea(tareaZonaId, horaLimite),
    onSuccess: () => {
      toast.success('Hora límite actualizada');
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['tablero'] });
      queryClient.invalidateQueries({ queryKey: ['admin'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        'No se pudo actualizar la hora límite';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const handleCambiarZonaTarea = (tarea: TareaZonaItem, zonaId: string) => {
    if (!zonaId || zonaId === tarea.zonaId || actualizarZonaMutation.isPending)
      return;
    actualizarZonaMutation.mutate({ tareaZonaId: tarea.id, zonaId });
  };

  const handleCambiarHoraTarea = (tarea: TareaZonaItem, horaHHmm: string) => {
    if (actualizarHoraMutation.isPending) return;
    const horaLimite = horaHHmm
      ? dayjs(`${fechaServicioStr}T${horaHHmm}:00`).toISOString()
      : null;
    actualizarHoraMutation.mutate({ tareaZonaId: tarea.id, horaLimite });
  };

  return {
    tabActivo,
    cambiarTab,
    fechaLabel: fechaSeleccionada
      ? fechaSeleccionada.format('dddd, D [de] MMMM')
      : '',
    zonasCatalogo,
    zonasTablero: tableroQuery.data?.data?.zonas ?? [],
    puedeEliminar: can('PLAN_DEL_DIA_ELIMINAR'),
    isLoadingZonas: zonasQuery.isLoading,
    isLoadingTablero: tableroQuery.isLoading,
    isCreating: crearPlanDiaMutation.isPending,
    isDeleting: eliminarPlanDiaMutation.isPending,
    isUpdatingTarea:
      reabrirMutation.isPending ||
      moverMananaMutation.isPending ||
      actualizarZonaMutation.isPending ||
      actualizarHoraMutation.isPending,
    tareaAEliminar,
    register,
    errors,
    onSubmit,
    solicitarEliminarTarea,
    cancelarEliminarTarea,
    confirmarEliminarTarea,
    handleReabrirTarea,
    handleMoverManana,
    handleCambiarZonaTarea,
    handleCambiarHoraTarea,
  };
}
