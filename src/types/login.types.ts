import { z } from 'zod';
import { AuthLoginResponseType, UserType } from './auth.types';

export const loginSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, 'El código PIN debe tener al menos 4 caracteres')
    .max(20, 'El código PIN no puede superar los 20 caracteres'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export interface ApiSuccessResponse<T> {
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

export type LoginApiResponse = ApiSuccessResponse<AuthLoginResponseType>;
export type ProfileApiResponse = ApiSuccessResponse<UserType>;
