'use client';

import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { toast } from 'sonner';
import { cateringService, tableroService } from '@/services';
import { useAppStore } from '@/store';
import {
  CateringDiaOption,
  CateringPasoLocal,
  PedidoCateringItem,
  PlantillaTareaCateringItem,
  ZonaCatalogoItem,
} from '@/types';

export function useCateringHook() {
  const queryClient = useQueryClient();
  const can = useAppStore((state) => state.can);
 
  const [cliente, setCliente] = useState('');
  const [dia, setDia] = useState<CateringDiaOption>('manana');
  const [horaSalida, setHoraSalida] = useState('12:00');
  const [zonaOverrides, setZonaOverrides] = useState<Record<string, string>>(
    {},
  );
  const [pasosTemporales, setPasosTemporales] = useState<CateringPasoLocal[]>(
    [],
  );
  const [modalPasoOpen, setModalPasoOpen] = useState(false);
  const [guardandoCatalogoId, setGuardandoCatalogoId] = useState<string | null>(
    null,
  );
  const [cateringAEliminar, setCateringAEliminar] =
    useState<PedidoCateringItem | null>(null);
  const [cateringAEditar, setCateringAEditar] =
    useState<PedidoCateringItem | null>(null);

  const zonasQuery = useQuery({
    queryKey: ['zonas', 'catalogo'],
    queryFn: () => tableroService.listarZonas(),
    staleTime: 5 * 60 * 1000,
  });

  const plantillaQuery = useQuery({
    queryKey: ['catering', 'plantilla'],
    queryFn: () => cateringService.listarPlantillaCatering(),
    staleTime: 5 * 60 * 1000,
  });

  const pedidosQuery = useQuery({
    queryKey: ['catering', 'pedidos'],
    queryFn: () => cateringService.listarPedidosCatering(),
  });
  


  const zonasCatalogo: ZonaCatalogoItem[] = zonasQuery.data?.data || [];

  const pasosPlantilla: PlantillaTareaCateringItem[] = useMemo(() => {
    const items = plantillaQuery.data?.data || [];
    return [...items]
      .filter((item) => item.activa !== false)
      .sort((a, b) => a.orden - b.orden);
  }, [plantillaQuery.data]);

  // Inicializar el mapa de zonas locales con la zona por defecto de cada paso
  useEffect(() => {
    if (pasosPlantilla.length === 0) return;
    setZonaOverrides((prev) => {
      const next = { ...prev };
      let changed = false;
      for (const paso of pasosPlantilla) {
        const zonaDefault = paso.zonaPorDefectoId || paso.zona?.id || '';
        if (!next[paso.id] && zonaDefault) {
          next[paso.id] = zonaDefault;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [pasosPlantilla]);

  const tareasLista: CateringPasoLocal[] = useMemo(() => {
    const fijos: CateringPasoLocal[] = pasosPlantilla.map((p) => ({
      id: p.id,
      titulo: p.titulo,
      minutosAntes: p.minutosAntes,
      zonaId: zonaOverrides[p.id] || p.zonaPorDefectoId || p.zona?.id || '',
      esTemporal: false,
    }));

    const temporales: CateringPasoLocal[] = pasosTemporales.map((t) => ({
      ...t,
      zonaId: zonaOverrides[t.id] || t.zonaId,
      esTemporal: true,
    }));

    return [...fijos, ...temporales];
  }, [pasosPlantilla, pasosTemporales, zonaOverrides]);

  const cambiarZonaPaso = (pasoId: string, nuevaZonaId: string) => {
    setZonaOverrides((prev) => ({
      ...prev,
      [pasoId]: nuevaZonaId,
    }));
  };

  const agregarPasoTemporal = (nuevoPaso: {
    titulo: string;
    minutosAntes: number;
    zonaId: string;
  }) => {
    const idTemporal = `temp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setPasosTemporales((prev) => [
      ...prev,
      {
        id: idTemporal,
        titulo: nuevoPaso.titulo.trim(),
        minutosAntes: nuevoPaso.minutosAntes,
        zonaId: nuevoPaso.zonaId,
        esTemporal: true,
      },
    ]);
    setZonaOverrides((prev) => ({
      ...prev,
      [idTemporal]: nuevoPaso.zonaId,
    }));
    setModalPasoOpen(false);
    toast.success('Paso temporal agregado a la lista.');
  };

  const eliminarPasoTemporal = (pasoId: string) => {
    setPasosTemporales((prev) => prev.filter((p) => p.id !== pasoId));
  };

  const guardarEnCatalogoMutation = useMutation({
    mutationFn: (paso: CateringPasoLocal) =>
      cateringService.crearPlantillaCatering({
        titulo: paso.titulo,
        minutosAntes: paso.minutosAntes,
        zonaPorDefectoId: paso.zonaId,
      }),
    onMutate: (paso) => {
      setGuardandoCatalogoId(paso.id);
    },
    onSuccess: (_data, paso) => {
      toast.success('Paso guardado en el catálogo de catering.');
      setPasosTemporales((prev) => prev.filter((p) => p.id !== paso.id));
      queryClient.invalidateQueries({ queryKey: ['catering', 'plantilla'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        'No se pudo guardar el paso en el catálogo.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
    onSettled: () => {
      setGuardandoCatalogoId(null);
    },
  });

  const crearCateringMutation = useMutation({
    mutationFn: () => {
      const fechaServicio =
        dia === 'hoy'
          ? dayjs().format('YYYY-MM-DD')
          : dayjs().add(1, 'day').format('YYYY-MM-DD');

      const tareas = tareasLista.map((paso) => ({
        titulo: paso.titulo,
        minutosAntes: paso.minutosAntes,
        zonaId: paso.zonaId,
      }));

      return cateringService.crearCatering({
        nombreCliente: cliente.trim(),
        fechaServicio,
        horaSalida,
        tareas,
      });
    },
    onSuccess: () => {
      toast.success('Catering programado correctamente.');
      setCliente('');
      setHoraSalida('');
      setPasosTemporales([]);
      queryClient.invalidateQueries({ queryKey: ['catering', 'pedidos'] });
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['tablero'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        'No se pudo programar el pedido de catering.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const eliminarCateringMutation = useMutation({
    mutationFn: (pedidoCateringId: string) =>
      cateringService.eliminarCatering(pedidoCateringId),
    onSuccess: () => {
      toast.success('Catering eliminado correctamente.');
      setCateringAEliminar(null);
      queryClient.invalidateQueries({ queryKey: ['catering', 'pedidos'] });
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['tablero'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        'No se pudo eliminar el pedido de catering.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const confirmarEliminarCatering = () => {
    if (!cateringAEliminar || eliminarCateringMutation.isPending) return;
    eliminarCateringMutation.mutate(cateringAEliminar.id);
  };

  const actualizarZonaTareaMutation = useMutation({
    mutationFn: ({
      tareaZonaId,
      zonaId,
    }: {
      tareaZonaId: string;
      zonaId: string;
    }) => cateringService.actualizarZonaTareaCatering(tareaZonaId, zonaId),
    onSuccess: () => {
      toast.success('Zona de tarea actualizada.');
      queryClient.invalidateQueries({ queryKey: ['catering', 'pedidos'] });
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['tablero'] });
      queryClient.invalidateQueries({ queryKey: ['admin'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || 'No se pudo actualizar la zona.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const actualizarHoraTareaMutation = useMutation({
    mutationFn: ({
      tareaZonaId,
      horaLimite,
    }: {
      tareaZonaId: string;
      horaLimite: string | null;
    }) => cateringService.actualizarHoraTareaCatering(tareaZonaId, horaLimite),
    onSuccess: () => {
      toast.success('Hora límite de tarea actualizada.');
      queryClient.invalidateQueries({ queryKey: ['catering', 'pedidos'] });
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['tablero'] });
      queryClient.invalidateQueries({ queryKey: ['admin'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        'No se pudo actualizar la hora límite.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const actualizarNombreCateringMutation = useMutation({
    mutationFn: ({
      pedidoCateringId,
      nombreCliente,
    }: {
      pedidoCateringId: string;
      nombreCliente: string;
    }) =>
      cateringService.actualizarNombreCatering(pedidoCateringId, nombreCliente),
    onSuccess: () => {
      toast.success('Nombre del catering actualizado.');
      queryClient.invalidateQueries({ queryKey: ['catering', 'pedidos'] });
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['tablero'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        'No se pudo actualizar el nombre del catering.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const pedidosProgramados = pedidosQuery.data?.data || [];
  const cateringAEditarActual = cateringAEditar
    ? pedidosProgramados.find((p) => p.id === cateringAEditar.id) ||
      cateringAEditar
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cliente.trim()) {
      toast.error('Ingresa el nombre del cliente.');
      return;
    }
    if (!horaSalida) {
      toast.error('Selecciona la hora de salida.');
      return;
    }
    crearCateringMutation.mutate();
  };

  return {
    cliente,
    setCliente,
    dia,
    setDia,
    horaSalida,
    setHoraSalida,
    zonasCatalogo,
    tareasLista,
    cambiarZonaPaso,
    modalPasoOpen,
    setModalPasoOpen,
    agregarPasoTemporal,
    eliminarPasoTemporal,
    guardarEnCatalogo: (paso: CateringPasoLocal) =>
      guardarEnCatalogoMutation.mutate(paso),
    guardandoCatalogoId,
    puedeCrearPlantilla: can('PLANTILLA_TAREA_CATERING_CREAR'),
    pedidosProgramados,
    isLoadingPedidos: pedidosQuery.isLoading,
    puedeEditarCatering: can('PEDIDOS_CATERING_EDITAR'),
    puedeEliminarCatering: can('PEDIDOS_CATERING_ELIMINAR'),
    cateringAEditar: cateringAEditarActual,
    abrirEditarCatering: (pedido: PedidoCateringItem) =>
      setCateringAEditar(pedido),
    cerrarEditarCatering: () => setCateringAEditar(null),
    actualizarZonaTareaCatering: (tareaZonaId: string, zonaId: string) =>
      actualizarZonaTareaMutation.mutate({ tareaZonaId, zonaId }),
    actualizarHoraTareaCatering: (
      tareaZonaId: string,
      horaLimite: string | null,
    ) => actualizarHoraTareaMutation.mutate({ tareaZonaId, horaLimite }),
    actualizarNombreCatering: (
      pedidoCateringId: string,
      nombreCliente: string,
    ) =>
      actualizarNombreCateringMutation.mutate({
        pedidoCateringId,
        nombreCliente,
      }),
    isUpdatingTareaCatering:
      actualizarZonaTareaMutation.isPending ||
      actualizarHoraTareaMutation.isPending ||
      actualizarNombreCateringMutation.isPending,
    cateringAEliminar,
    solicitarEliminarCatering: (pedido: PedidoCateringItem) =>
      setCateringAEliminar(pedido),
    cancelarEliminarCatering: () => setCateringAEliminar(null),
    confirmarEliminarCatering,
    isDeletingCatering: eliminarCateringMutation.isPending,
    isLoading: zonasQuery.isLoading || plantillaQuery.isLoading,
    isSubmitting: crearCateringMutation.isPending,
    handleSubmit,
  };
}
