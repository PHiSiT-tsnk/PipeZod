import { z } from 'zod';
import { EQUIPMENTS_STATUSES, EQUIPMENTS_TYPES } from '../equipments.data.js';

export const equipmentQuerySchema = z.object({
  type: z.enum(EQUIPMENTS_TYPES).optional(),
  status: z.enum(EQUIPMENTS_STATUSES).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

const equipmentBaseSchema = z.object({
  name: z.string().trim().min(1).max(120),
  type: z.enum(EQUIPMENTS_TYPES),
  status: z.enum(EQUIPMENTS_STATUSES),
  pricePerDay: z.number().int().min(0).max(5000),
  year: z.number().int().min(2550).max(2569),
});

export const createEquipmentSchema = equipmentBaseSchema.refine(
  (data) => !(data.status === 'repair' && data.pricePerDay !== 0),
  {
    message: 'เมื่อ status เป็น repair ค่า pricePerDay ต้องเป็น 0',
    path: ['pricePerDay'],
  },
);

export const updateEquipmentSchema = equipmentBaseSchema
  .partial()
  .refine(
    (data) =>
      !(
        data.status === 'repair' &&
        data.pricePerDay !== undefined &&
        data.pricePerDay !== 0
      ),
    {
      message: 'เมื่อ status เป็น repair ค่า pricePerDay ต้องเป็น 0',
      path: ['pricePerDay'],
    },
  );

export type EquipmentQueryDto = z.infer<typeof equipmentQuerySchema>;
export type CreateEquipmentInput = z.infer<typeof createEquipmentSchema>;
export type UpdateEquipmentInput = z.infer<typeof updateEquipmentSchema>;