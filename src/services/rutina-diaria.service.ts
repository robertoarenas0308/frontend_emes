import api from '@/lib/axios';
import {
  CreatePlantillaRutinaDiariaPayload,
  PlantillaRutinaDiariaListResponse,
  UpdatePlantillaRutinaDiariaPayload,
} from '@/types';

export const rutinaDiariaService = {
  listarPlantillaRutinaDiaria:
    async (): Promise<PlantillaRutinaDiariaListResponse> => {
      const { data } = await api.post<PlantillaRutinaDiariaListResponse>(
        '/plantilla_rutina_diaria/listar',
        {
          limit: 200,
          page: 1,
          search: {},
        },
      );
      return data;
    },

  crearPlantillaRutinaDiaria: async (
    payload: CreatePlantillaRutinaDiariaPayload,
  ) => {
    const { data } = await api.post('/plantilla_rutina_diaria', payload);
    return data;
  },

  actualizarPlantillaRutinaDiaria: async (
    id: string,
    payload: UpdatePlantillaRutinaDiariaPayload,
  ) => {
    const { data } = await api.patch(`/plantilla_rutina_diaria/${id}`, payload);
    return data;
  },

  eliminarPlantillaRutinaDiaria: async (id: string) => {
    const { data } = await api.delete(`/plantilla_rutina_diaria/${id}`);
    return data;
  },
};
