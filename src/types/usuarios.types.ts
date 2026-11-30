export interface UsuarioItem {
  id: string;
  nombre: string;
  ssn: string;
  telefono?: string | null;
  rolId: string;
  zonaPorDefectoId?: string | null;
  activo: boolean;
  rol?: {
    id: string;
    nombre: string;
  };
  zonaPorDefecto?: {
    id: string;
    nombre: string;
  } | null;
}

export interface UsuariosListResponse {
  success?: boolean;
  data: UsuarioItem[];
}

export interface CreateUsuarioPayload {
  nombre: string;
  ssn: string;
  telefono?: string;
  pin: string;
  rolId: string;
  zonaPorDefectoId?: string | null;
  activo?: boolean;
}

export type UpdateUsuarioPayload = Partial<CreateUsuarioPayload>;
