import { z } from 'zod';

const noHtmlRegex = /^[^<>]*$/;

/**
 * Esquema de Validación de Zod.
 * Regula la estructura y los tipos de datos requeridos al crear o editar un evento.
 * 
 * Por qué usar Zod: 
 * Se asegura de que el Frontend solo envíe datos "limpios" y válidos hacia nuestro API/Backend.
 * Se integra a la perfección con `react-hook-form` como un 'Resolver'.
 */
export const eventSchema = z.object({
  name: z.string()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(100, 'El nombre es muy largo')
    .regex(noHtmlRegex, 'No se permiten caracteres especiales (<, >)'),
  date: z.string()
    .min(1, 'La fecha es obligatoria')
    .refine((dateString) => new Date(dateString) >= new Date(new Date().setHours(0, 0, 0, 0)), {
      message: 'La fecha no puede estar en el pasado',
    }),
  location: z.string()
    .min(2, 'La ubicación es obligatoria')
    .max(100, 'Ubicación muy larga')
    .regex(noHtmlRegex, 'Caracteres inválidos'),
  description: z.string()
    .min(10, 'La descripción es muy corta')
    .max(1000, 'Máximo 1000 caracteres')
    .regex(noHtmlRegex, 'No se permite código HTML en la descripción'),
  image: z.string().url('Debe ser una URL válida').or(z.literal('')),
  category: z.string()
    .min(2, 'La categoría es obligatoria')
    .regex(noHtmlRegex, 'Categoría inválida')
});
