import api from '@/lib/axios';
import {
  TableroApiResponse,
  TableroPayload,
  UsuariosPaginatedApiResponse,
  ZonasPaginatedApiResponse,
} from '@/types';

export const tableroService = {
  listarZonas: async (): Promise<ZonasPaginatedApiResponse> => {
    const { data } = await api.post<ZonasPaginatedApiResponse>('/zona/listar', {
      page: 1,
      limit: 50,
      search: { activa: true },
    });
    return data;
  },

  listarUsuariosActivos: async (): Promise<UsuariosPaginatedApiResponse> => {
    const { data } = await api.post<UsuariosPaginatedApiResponse>(
      '/usuarios/listar',
      {
        page: 1,
        limit: 100,
        search: { activo: true },
      },
    );
    return data;
  },

  obtenerTablero: async (
    payload: TableroPayload,
  ): Promise<TableroApiResponse> => {
    const { data } = await api.post<TableroApiResponse>(
      '/tarea_zona/tablero',
      payload,
    );
    return data;
  },

  obtenerResumenUsuarios: async (fechaServicio?: string) => {
    const { data } = await api.get<{
      success?: boolean;
      data: Array<{
        usuarioId: string;
        nombre: string;
        zonaNombre: string | null;
        hoy: number;
        hoyEnSuZona: number;
        hoyApoyoCompartidas: number;
        previos5Dias: number;
        total: number;
      }>;
    }>('/tarea_zona/resumen-usuarios', {
      params: fechaServicio ? { fechaServicio } : undefined,
    });
    return data;
  },

  completarTarea: async (tareaId: string, ejecutadaPorId: string) => {
    const { data } = await api.patch(`/tarea_zona/${tareaId}/completar`, {
      ejecutadaPorId,
    });
    return data;
  },
};
