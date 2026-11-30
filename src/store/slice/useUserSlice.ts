import { StateCreator } from 'zustand';
import { PermisoType, UserType } from '@/types';

export type GuardarUsuarioPayload =
  | {
      user: UserType;
      permisos_usuario?: string[];
      todosLosPermisos?: PermisoType[];
      todos_los_permisos?: PermisoType[];
    }
  | UserType;

export type UserState = {
  user: UserType | null;
  permisos_usuario: string[];
  todos_los_permisos: PermisoType[];
  guardarUsuario: (data: GuardarUsuarioPayload) => void;
  limpiarUsuario: () => void;
  can: (permiso: string) => boolean;
  getRolCodigo: () => string;
};

// Slice de usuario conectado con la respuesta de AuthService.login y AuthService.getProfile del backend
export const useUserSlice: StateCreator<UserState> = (set, get) => ({
  user: null,
  permisos_usuario: [],
  todos_los_permisos: [],

  guardarUsuario: (data) => {
    const rawUser: UserType = 'user' in data ? data.user : data;

    let rolNombre = 'OPERARIO';

    if (
      rawUser.rol &&
      typeof rawUser.rol === 'object' &&
      rawUser.rol.nombre
    ) {
      rolNombre = rawUser.rol.nombre;
    } else if (rawUser.rolNombre) {
      rolNombre = rawUser.rolNombre;
    }

    const userNormalizado: UserType = {
      ...rawUser,
      rolNombre: rolNombre.toUpperCase(),
    };

    const permisosUsuario =
      ('permisos_usuario' in data && data.permisos_usuario) ||
      rawUser.permisosCodigos ||
      rawUser.rol?.permisos?.map((p) => p.codigo) ||
      [];

    const todosLosPermisos =
      ('todosLosPermisos' in data && data.todosLosPermisos) ||
      ('todos_los_permisos' in data && data.todos_los_permisos) ||
      get().todos_los_permisos ||
      [];

    set({
      user: userNormalizado,
      permisos_usuario: permisosUsuario,
      todos_los_permisos: todosLosPermisos,
    });
  },

  limpiarUsuario: () => {
    set({
      user: null,
      permisos_usuario: [],
      todos_los_permisos: [],
    });
  },

  getRolCodigo: () => {
    const { user } = get();
    if (!user) return '';
    if (user.rol?.nombre) return user.rol.nombre.toUpperCase();
    return user.rolNombre?.toUpperCase() || '';
  },

  can: (permiso: string) => {
    const { user, permisos_usuario } = get();
    if (!user || !user.activo) return false;

    const rolUpper =
      user.rol?.nombre?.toUpperCase() || user.rolNombre?.toUpperCase() || '';

    // 1. El rol ADMIN del sistema posee acceso total a todos los permisos
    if (
      rolUpper === 'ADMIN' ||
      rolUpper === 'SUPER_ADMIN' ||
      rolUpper === 'ADMINISTRADOR' ||
      (user.rol?.esSistema && rolUpper === 'ADMIN')
    ) {
      return true;
    }

    // 2. Otros roles operativos validan contra su arreglo de códigos de permisos
    return permisos_usuario?.includes(permiso) ?? false;
  },
});
