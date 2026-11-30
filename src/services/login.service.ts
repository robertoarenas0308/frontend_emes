import api from '@/lib/axios';
import {
  ApiSuccessResponse,
  LoginApiResponse,
  LoginFormValues,
  ProfileApiResponse,
} from '@/types';

export const loginService = {
  login: async (payload: LoginFormValues): Promise<LoginApiResponse> => {
    const { data } = await api.post<LoginApiResponse>('/auth/login', payload);
    return data;
  },

  logout: async (): Promise<ApiSuccessResponse<{ message: string }>> => {
    const { data } =
      await api.post<ApiSuccessResponse<{ message: string }>>('/auth/logout');
    return data;
  },

  getPerfil: async (): Promise<ProfileApiResponse> => {
    const { data } = await api.get<ProfileApiResponse>('/auth/perfil');
    return data;
  },
};
