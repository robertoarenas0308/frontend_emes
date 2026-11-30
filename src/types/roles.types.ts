export interface PermisoItem {
  id: string;
  codigo: string;
  nombre: string;
  accion?: string;
  moduloId?: string;
  modulo?: {
    id: string;
    codigo: string;
    nombre: string;
    orden?: number;
  };
}

export interface ModuloConPermisos {
  id: string;
  codigo: string;
  nombre: string;
  orden: number;
  permisos: PermisoItem[];
}

export interface RoleItem {
  id: string;
  nombre: string;
  descripcion?: string | null;
  esSistema?: boolean;
  activo?: boolean;
  permisos?: Array<{
    permisoId?: string;
    permiso?: PermisoItem;
  }>;
  _count?: {
    usuarios?: number;
    permisos?: number;
  };
}

export interface RolesListResponse {
  success?: boolean;
  data: RoleItem[];
}

export interface CreateRolePayload {
  nombre: string;
  descripcion?: string | null;
  permisosIds: string[];
}

export type UpdateRolePayload = Partial<CreateRolePayload> & {
  activo?: boolean;
};
