import { ApiSuccessResponse } from './login.types';

export type OrigenTarea = 'CATERING' | 'RUTINA_DIARIA' | 'PLAN_DEL_DIA';
export type EstadoTarea = 'PENDIENTE' | 'EN_PROGRESO' | 'COMPLETADA' | 'OMITIDA';

export interface ZonaCatalogoItem {
  id: string;
  nombre: string;
  orden: number;
  activa: boolean;
}

export interface TareaZonaItem {
  id: string;
  fechaServicio: string;
  origen: OrigenTarea;
  zonaId: string;
  titulo: string;
  horaInicio: string | null;
  horaLimite: string | null;
  minutosAntes: number | null;
  orden: number;
  estado: EstadoTarea;
  ejecutadaEn: string | null;
  ejecutadaPorId: string | null;
  pedidoCateringId: string | null;
  plantillaCateringId: string | null;
  plantillaRutinaId: string | null;
  planDelDiaId: string | null;
  vencida: boolean;
  ejecutadaPor: {
    id: string;
    nombre: string;
    ssn: string;
  } | null;
  pedidoCatering: {
    id: string;
    nombreCliente: string;
    fechaServicio: string;
    horaSalida: string;
    estado: string;
    notas: string | null;
  } | null;
}

export interface ZonaTableroResumen {
  total: number;
  completadas: number;
  pendientes: number;
  vencidas: number;
  porcentaje: number;
}

export interface ZonaTablero {
  id: string;
  nombre: string;
  orden: number;
  activa: boolean;
  resumen: ZonaTableroResumen;
  tareas: TareaZonaItem[];
  tareasMasTarde?: TareaZonaItem[];
}

export interface TableroResumen {
  totalTareas: number;
  completadas: number;
  pendientes: number;
  vencidas: number;
  porcentaje: number;
  cateringHoy: number;
}

export interface TableroResponse {
  fechaServicio: string;
  ahora: string;
  resumen: TableroResumen;
  zonas: ZonaTablero[];
  tareasMasTarde?: TareaZonaItem[];
}

export interface TableroPayload {
  fechaServicio?: string;
  ahora?: string;
  zonaIds?: string[];
}

export type TableroApiResponse = ApiSuccessResponse<TableroResponse>;

export interface ZonasPaginatedApiResponse {
  statusCode: number;
  message: string;
  data: ZonaCatalogoItem[];
  timestamp: string;
}

export interface UsuarioOperativoItem {
  id: string;
  nombre: string;
  ssn: string;
  activo: boolean;
  rolId: string;
  rol: {
    id: string;
    nombre: string;
  } | null;
  zonaPorDefectoId: string | null;
}

export interface UsuariosPaginatedApiResponse {
  statusCode: number;
  message: string;
  data: UsuarioOperativoItem[];
  timestamp: string;
}
