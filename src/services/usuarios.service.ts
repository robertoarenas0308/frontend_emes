import api from '@/lib/axios';
import {
  CreateUsuarioPayload,
  UpdateUsuarioPayload,
  UsuariosListResponse,
} from '@/types';

export const usuariosService = {
  listarUsuarios: async (
    params: {
      page?: number;
      limit?: number;
      search?: Record<string, unknown>;
    } = {},
  ): Promise<UsuariosListResponse> => {
    const { data } = await api.post<UsuariosListResponse>('/usuarios/listar', {
      limit: params.limit ?? 10,
      page: params.page ?? 1,
      search: params.search ?? {},
    });
    return data;
  },

  crearUsuario: async (payload: CreateUsuarioPayload) => {
    const { data } = await api.post('/usuarios', payload);
    return data;
  },

  actualizarUsuario: async (id: string, payload: UpdateUsuarioPayload) => {
    const { data } = await api.patch(`/usuarios/${id}`, payload);
    return data;
  },

  eliminarUsuario: async (id: string) => {
    const { data } = await api.delete(`/usuarios/${id}`);
    return data;
  },
};
