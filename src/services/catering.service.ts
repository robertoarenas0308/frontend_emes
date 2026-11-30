import api from '@/lib/axios';
import {
  CreateCateringPayload,
  CreatePlantillaCateringPayload,
  PedidoCateringListResponse,
  PlantillaCateringListResponse,
} from '@/types';

export const cateringService = {
  listarPlantillaCatering: async (): Promise<PlantillaCateringListResponse> => {
    const { data } = await api.post<PlantillaCateringListResponse>(
      '/plantilla_tarea_catering/listar',
      {
        limit: 100,
        page: 1,
      },
    );
    return data;
  },

  crearPlantillaCatering: async (payload: CreatePlantillaCateringPayload) => {
    const { data } = await api.post('/plantilla_tarea_catering', payload);
    return data;
  },

  crearCatering: async (payload: CreateCateringPayload) => {
    const { data } = await api.post('/tarea_zona/crear-catering', payload);
    return data;
  },

  listarPedidosCatering: async (): Promise<PedidoCateringListResponse> => {
    console.log('listarPedidosCatering')
    const { data } = await api.post<PedidoCateringListResponse>(
      '/pedido_catering/listar',
      {
        limit: 50,
        page: 1,
        search: {},
      },
    );
      console.log(data)
    return data;
  },

  eliminarCatering: async (pedidoCateringId: string) => {
    const { data } = await api.delete(
      `/tarea_zona/catering/${pedidoCateringId}`,
    );
    return data;
  },
};
