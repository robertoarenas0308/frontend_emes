import api from '@/lib/axios';
import {
  CreateRolePayload,
  ModuloConPermisos,
  RolesListResponse,
  UpdateRolePayload,
} from '@/types';

export const rolesService = {
  listarRoles: async (params: {
    page?: number;
    limit?: number;
    search?: Record<string, unknown>;
  } = {}): Promise<RolesListResponse> => {
    const { data } = await api.post<RolesListResponse>('/roles/listar', {
      limit: params.limit ?? 10,
      page: params.page ?? 1,
      search: params.search ?? {},
    });
    return data;
  },

  crearRole: async (payload: CreateRolePayload) => {
    const { data } = await api.post('/roles', payload);
    return data;
  },

  actualizarRole: async (id: string, payload: UpdateRolePayload) => {
    const { data } = await api.patch(`/roles/${id}`, payload);
    return data;
  },

  eliminarRole: async (id: string) => {
    const { data } = await api.delete(`/roles/${id}`);
    return data;
  },

  listarPermisos: async (): Promise<{ data: ModuloConPermisos[] }> => {
    const { data } = await api.post<{ data: ModuloConPermisos[] }>(
      '/modulo/listar',
      {},
    );
    return data;
  },
};
