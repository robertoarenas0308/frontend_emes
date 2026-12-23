export type CateringDiaOption = 'hoy' | 'manana';

export interface PlantillaTareaCateringItem {
  id: string;
  titulo: string;
  minutosAntes: number;
  zonaPorDefectoId: string;
  orden: number;
  activa: boolean;
  zona?: {
    id: string;
    nombre: string;
  };
}

export interface PlantillaCateringListResponse {
  success: boolean;
  data: PlantillaTareaCateringItem[];
}

export interface CateringPasoLocal {
  id: string;
  titulo: string;
  minutosAntes: number;
  zonaId: string;
  esTemporal?: boolean;
}

export interface CreatePlantillaCateringPayload {
  titulo: string;
  minutosAntes: number;
  zonaPorDefectoId: string;
}

export interface CateringTareaOverride {
  titulo: string;
  minutosAntes: number;
  zonaId: string;
}

export interface CreateCateringPayload {
  nombreCliente: string;
  fechaServicio: string;
  horaSalida: string;
  tareas?: CateringTareaOverride[];
}

export interface PedidoCateringTareaItem {
  id: string;
  titulo?: string;
  estado: string;
  zonaId?: string;
  horaLimite?: string | null;
  zona?: {
    id: string;
    nombre: string;
  };
}

export interface PedidoCateringItem {
  id: string;
  nombreCliente: string;
  fechaServicio: string;
  horaSalida: string;
  estado?: string;
  tareas?: PedidoCateringTareaItem[];
}

export interface PedidoCateringListResponse {
  success: boolean;
  data: PedidoCateringItem[];
}
