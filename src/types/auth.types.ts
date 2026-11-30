export interface ModuloType {
  id: string;
  codigo: string;
  nombre: string;
  descripcion?: string | null;
  orden: number;
  activo?: boolean;
}

export interface PermisoType {
  id: string;
  codigo: string;
  nombre: string;
  accion: 'VER' | 'CREAR' | 'EDITAR' | 'ELIMINAR' | 'ACCION_ESPECIAL' | string;
  moduloId: string;
  activo?: boolean;
  modulo: ModuloType | null;
}

export interface ZonaResumenType {
  id: string;
  nombre: string;
  orden: number;
  activa: boolean;
}

export interface RolUsuarioType {
  id: string;
  nombre: string;
  descripcion: string | null;
  esSistema: boolean;
  permisos?: PermisoType[];
}

export interface UserType {
  id: string;
  nombre: string;
  ssn: string;
  telefono: string | null;
  activo: boolean;
  zonaPorDefectoId: string | null;
  zonaPorDefecto: ZonaResumenType | null;
  rolId: string;
  rolNombre: string | null;
  rol: RolUsuarioType | null;
  permisosCodigos: string[];
}

export interface AuthLoginResponseType {
  user: UserType;
  todosLosPermisos: PermisoType[];
}
