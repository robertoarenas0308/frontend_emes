'use client';

import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/es';
import { toast } from 'sonner';
import { tableroService } from '@/services';
import { useAppStore } from '@/store';
import {
  TareaZonaItem,
  UsuarioOperativoItem,
  ZonaCatalogoItem,
} from '@/types';

dayjs.locale('es');

const ZONAS_FRENTE_NOMBRES = ['frente.delantera', 'tareas compartidas'];

export function useFrenteHook() {
  const queryClient = useQueryClient();
  const can = useAppStore((state) => state.can);
  const [ahora, setAhora] = useState<Dayjs | null>(null);
  const [completadasAbierto, setCompletadasAbierto] = useState(true);
  const [masTardeAbierto, setMasTardeAbierto] = useState(false);
  const [tareaSeleccionada, setTareaSeleccionada] =
    useState<TareaZonaItem | null>(null);

  // Inicializar reloj en el cliente y actualizar cada 2 minutos para sincronizar con el polling
  useEffect(() => {
    setAhora(dayjs());
    const interval = setInterval(() => {
      setAhora(dayjs());
    }, 120_000);

    return () => clearInterval(interval);
  }, []);

  const zonasQuery = useQuery({
    queryKey: ['zonas', 'catalogo'],
    queryFn: () => tableroService.listarZonas(),
    staleTime: 5 * 60 * 1000,
  });

  const usuariosQuery = useQuery({
    queryKey: ['usuarios', 'activos'],
    queryFn: () => tableroService.listarUsuariosActivos(),
    staleTime: 5 * 60 * 1000,
  });

  const frenteZonaIds = useMemo(() => {
    const zonas: ZonaCatalogoItem[] = zonasQuery.data?.data || [];
    return zonas
      .filter((z) => ZONAS_FRENTE_NOMBRES.includes(z.nombre.toLowerCase()))
      .map((z) => z.id);
  }, [zonasQuery.data]);

  const fechaServicioStr = ahora ? ahora.format('YYYY-MM-DD') : '';

  const tableroQuery = useQuery({
    queryKey: ['tablero', 'frente', fechaServicioStr, frenteZonaIds],
    queryFn: () =>
      tableroService.obtenerTablero({
        fechaServicio: fechaServicioStr,
        ahora: dayjs().toISOString(),
        zonaIds: frenteZonaIds,
      }),
    enabled: Boolean(ahora) && frenteZonaIds.length > 0,
    refetchInterval: 120_000, // Polling automático cada 2 minutos
  });

  const toggleCompletadas = () => {
    setCompletadasAbierto((prev) => !prev);
  };

  const toggleMasTarde = () => {
    setMasTardeAbierto((prev) => !prev);
  };

  const tablero = tableroQuery.data?.data;
  const zonas = tablero?.zonas ?? [];
  const tareasCompletadas = zonas.flatMap((zona) =>
    zona.tareas.filter((t) => t.estado === 'COMPLETADA'),
  );
  const tareasMasTarde = tablero?.tareasMasTarde ?? [];
  const puedeVerMasTarde = can('TAREAS_ZONA_VER_MAS_TARDE');

  const zonaDeTareaSeleccionada = useMemo(() => {
    if (!tareaSeleccionada) return null;
    return zonas.find((z) => z.id === tareaSeleccionada.zonaId) ?? null;
  }, [tareaSeleccionada, zonas]);

  const usuariosParaModal = useMemo(() => {
    const todos: UsuarioOperativoItem[] = usuariosQuery.data?.data || [];
    const sinAdmin = todos.filter(
      (u) => u.activo && u.rol?.nombre?.toUpperCase() !== 'ADMIN',
    );

    if (!tareaSeleccionada) return [];

    const esCompartida =
      zonaDeTareaSeleccionada?.nombre.toLowerCase().includes('compartidas') ??
      false;

    if (esCompartida) {
      return sinAdmin;
    }

    return sinAdmin.filter(
      (u) => u.zonaPorDefectoId === tareaSeleccionada.zonaId,
    );
  }, [usuariosQuery.data, tareaSeleccionada, zonaDeTareaSeleccionada]);

  const abrirModalCompletar = (tarea: TareaZonaItem) => {
    setTareaSeleccionada(tarea);
  };

  const cerrarModalCompletar = () => {
    setTareaSeleccionada(null);
  };

  const completarTareaMutation = useMutation({
    mutationFn: ({
      tareaId,
      ejecutadaPorId,
    }: {
      tareaId: string;
      ejecutadaPorId: string;
    }) => tableroService.completarTarea(tareaId, ejecutadaPorId),
    onSuccess: (_data, variables) => {
      const usuario = usuariosParaModal.find(
        (u) => u.id === variables.ejecutadaPorId,
      );
      toast.success(
        `Tarea completada${usuario ? ` por ${usuario.nombre}` : ''}`,
      );
      setTareaSeleccionada(null);
      queryClient.invalidateQueries({ queryKey: ['tablero', 'frente'] });
      queryClient.invalidateQueries({ queryKey: ['admin'] });
      queryClient.invalidateQueries({ queryKey: ['plan-del-dia'] });
      queryClient.invalidateQueries({ queryKey: ['catering', 'pedidos'] });
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || 'No se pudo completar la tarea';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    },
  });

  const handleSeleccionarUsuario = (usuario: UsuarioOperativoItem) => {
    if (!tareaSeleccionada || completarTareaMutation.isPending) return;
    completarTareaMutation.mutate({
      tareaId: tareaSeleccionada.id,
      ejecutadaPorId: usuario.id,
    });
  };

  return {
    ahora,
    fechaFormateada: ahora
      ? `${ahora.format('dddd, D [de] MMMM')} · hoy · ${ahora.format('h:mm A')}`
      : 'Cargando fecha...',
    horaActualTexto: ahora ? ahora.format('h:mm A') : '--:--',
    resumen: tablero?.resumen ?? {
      totalTareas: 0,
      completadas: 0,
      pendientes: 0,
      vencidas: 0,
      porcentaje: 0,
      cateringHoy: 0,
    },
    zonas,
    tareasCompletadas,
    completadasAbierto,
    toggleCompletadas,
    tareasMasTarde,
    masTardeAbierto,
    toggleMasTarde,
    puedeVerMasTarde,
    tareaSeleccionada,
    zonaNombreModal: zonaDeTareaSeleccionada?.nombre ?? 'FRENTE',
    usuariosParaModal,
    isLoadingUsuarios: usuariosQuery.isLoading,
    abrirModalCompletar,
    cerrarModalCompletar,
    handleSeleccionarUsuario,
    isLoading: zonasQuery.isLoading || tableroQuery.isLoading,
    isFetching: tableroQuery.isFetching,
    isError: zonasQuery.isError || tableroQuery.isError,
  };
}
