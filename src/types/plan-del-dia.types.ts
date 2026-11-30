import { z } from 'zod';

export type PlanDelDiaTab = 'hoy' | 'manana';

export const createPlanDelDiaFormSchema = z.object({
  titulo: z
    .string()
    .trim()
    .min(1, 'El nombre de la tarea es obligatorio')
    .max(200, 'La tarea no puede superar los 200 caracteres'),
  zonaId: z.string().uuid('Selecciona una zona válida'),
  horaLimite: z.string().trim().optional().nullable(),
  fechaServicio: z.string().trim().min(1, 'La fecha de servicio es obligatoria'),
});

export type PlanDelDiaFormValues = z.infer<typeof createPlanDelDiaFormSchema>;
