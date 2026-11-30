'use client';

import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { tableroService } from '@/services';

export function useAdminDashboardHook() {
  const [fechaHoy, setFechaHoy] = useState('');
  const [ahoraIso, setAhoraIso] = useState('');

  useEffect(() => {
    const ahora = dayjs();
    setFechaHoy(ahora.format('YYYY-MM-DD'));
    setAhoraIso(ahora.toISOString());
  }, []);

  const tableroQuery = useQuery({
    queryKey: ['admin', 'dashboard', fechaHoy],
    queryFn: () =>
      tableroService.obtenerTablero({
        fechaServicio: fechaHoy,
        ahora: ahoraIso,
      }),
    enabled: Boolean(fechaHoy && ahoraIso),
  });

  const resumenUsuariosQuery = useQuery({
    queryKey: ['admin', 'resumen-usuarios', fechaHoy],
    queryFn: () => tableroService.obtenerResumenUsuarios(fechaHoy),
    enabled: Boolean(fechaHoy),
  });

  const tarjetas = useMemo(() => {
    const data = tableroQuery.data?.data;
    const zonas = data?.zonas || [];
    const resumen = data?.resumen;

    const calcularGrupo = (nombres: string[]) => {
      const filtradas = zonas.filter((z) =>
        nombres.includes(z.nombre.toLowerCase()),
      );
      const total = filtradas.reduce((acc, z) => acc + z.resumen.total, 0);
      const completadas = filtradas.reduce(
        (acc, z) => acc + z.resumen.completadas,
        0,
      );
      const porcentaje = total > 0 ? Math.round((completadas / total) * 100) : 0;
      return { total, completadas, porcentaje };
    };

    const frente = calcularGrupo(['frente.delantera', 'tareas compartidas']);
    const cocina = calcularGrupo([
      'defensa',
      'mediocampo',
      'tareas compartidas',
    ]);

    return [
      {
        id: 'frente',
        valor: `${frente.porcentaje}%`,
        subtitulo: `Frente · ${frente.completadas}/${frente.total}`,
      },
      {
        id: 'cocina',
        valor: `${cocina.porcentaje}%`,
        subtitulo: `Cocina · ${cocina.completadas}/${cocina.total}`,
      },
      {
        id: 'vencidas',
        valor: resumen?.vencidas ?? 0,
        subtitulo: 'Tareas vencidas',
      },
      {
        id: 'catering',
        valor: resumen?.cateringHoy ?? 0,
        subtitulo: 'Catering hoy',
      },
    ];
  }, [tableroQuery.data]);

  const registroHoy = useMemo(() => {
    const zonas = tableroQuery.data?.data?.zonas || [];
    const completadas = zonas.flatMap((z) =>
      z.tareas.filter((t) => t.estado === 'COMPLETADA'),
    );

    return completadas.sort((a, b) => {
      const timeA = a.ejecutadaEn ? new Date(a.ejecutadaEn).getTime() : 0;
      const timeB = b.ejecutadaEn ? new Date(b.ejecutadaEn).getTime() : 0;
      return timeB - timeA;
    });
  }, [tableroQuery.data]);

  return {
    tarjetas,
    resumenUsuarios: resumenUsuariosQuery.data?.data || [],
    registroHoy,
    isLoadingResumen: resumenUsuariosQuery.isLoading || !fechaHoy,
    isLoading: tableroQuery.isLoading || !fechaHoy,
  };
}
