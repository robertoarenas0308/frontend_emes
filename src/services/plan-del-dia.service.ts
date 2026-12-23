import api from '@/lib/axios';
import { PlanDelDiaFormValues, TableroApiResponse } from '@/types';

export const planDelDiaService = {
  crearPlanDia: async (payload: PlanDelDiaFormValues) => {
    const body = {
      titulo: payload.titulo,
      zonaId: payload.zonaId,
      fechaServicio: payload.fechaServicio,
      ...(payload.horaLimite && payload.horaLimite.trim() !== ''
        ? { horaLimite: payload.horaLimite.trim() }
        : {}),
    };
    const { data } = await api.post('/tarea_zona/crear-plan-dia', body);
    return data;
  },

  obtenerTableroFecha: async (
    fechaServicio: string,
    ahoraIso: string,
  ): Promise<TableroApiResponse> => {
    const { data } = await api.post<TableroApiResponse>(
      '/tarea_zona/tablero',
      {
        fechaServicio,
        ahora: ahoraIso,
      },
    );
    return data;
  },

  eliminarPlanDia: async (planDelDiaId: string) => {
    const { data } = await api.delete(`/tarea_zona/plan-dia/${planDelDiaId}`);
    return data;
  },

  eliminarTareaZona: async (tareaZonaId: string) => {
    const { data } = await api.delete(`/tarea_zona/${tareaZonaId}`);
    return data;
  },

  reabrirTarea: async (tareaZonaId: string) => {
    const { data } = await api.patch(`/tarea_zona/${tareaZonaId}/reabrir`);
    return data;
  },

  moverTareaManana: async (tareaZonaId: string) => {
    const { data } = await api.patch(
      `/tarea_zona/${tareaZonaId}/mover-manana`,
    );
    return data;
  },

  actualizarZonaTarea: async (tareaZonaId: string, zonaId: string) => {
    const { data } = await api.patch(`/tarea_zona/${tareaZonaId}/zona`, {
      zonaId,
    });
    return data;
  },

  actualizarHoraTarea: async (
    tareaZonaId: string,
    horaLimite: string | null,
  ) => {
    const { data } = await api.patch(`/tarea_zona/${tareaZonaId}/hora-limite`, {
      horaLimite,
    });
    return data;
  },
};
