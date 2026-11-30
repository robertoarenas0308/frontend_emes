export interface PlantillaRutinaDiariaItem {
  id: string;
  titulo: string;
  descripcion?: string | null;
  zonaId: string;
  horaInicio: string | null;
  horaFin: string | null;
  orden: number;
  activa: boolean;
  zona?: {
    id: string;
    nombre: string;
    orden?: number;
  };
}

export interface PlantillaRutinaDiariaListResponse {
  success: boolean;
  data: PlantillaRutinaDiariaItem[];
}

export interface RutinaDiariaZonaGrupo {
  zonaId: string;
  zonaNombre: string;
  zonaOrden: number;
  tareas: PlantillaRutinaDiariaItem[];
}

export interface CreatePlantillaRutinaDiariaPayload {
  titulo: string;
  descripcion?: string | null;
  horaInicio: string;
  horaFin?: string | null;
  zonaId: string;
}

export type UpdatePlantillaRutinaDiariaPayload =
  Partial<CreatePlantillaRutinaDiariaPayload> & {
    orden?: number;
  };
