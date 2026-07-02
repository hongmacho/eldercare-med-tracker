import { z } from 'zod'

export const medicationSchema = z.object({
  elderlyId: z.string().min(1, '어르신 ID가 필요합니다'),
  name: z.string().min(1, '약물 이름이 필요합니다').max(255, '약물 이름이 너무 깁니다'),
  dosage: z.string().max(255, '용량 설명이 너무 깁니다').optional().nullable(),
  frequency: z.string().max(255, '빈도 설명이 너무 깁니다').optional().nullable(),
  timeOfDay: z.enum(['morning', 'lunch', 'dinner', 'custom']).describe('유효한 시간대를 선택해주세요'),
  customTime: z.string().regex(/^\d{2}:\d{2}$/, '시간 형식이 올바르지 않습니다 (HH:MM)').optional().nullable(),
  notes: z.string().max(1000, '메모가 너무 깁니다').optional().nullable(),
})

export type MedicationInput = z.infer<typeof medicationSchema>

export const medicationLogSchema = z.object({
  medicationId: z.string().min(1, '약물 ID가 필요합니다'),
  elderlyId: z.string().min(1, '어르신 ID가 필요합니다'),
  takenAt: z.string().datetime('유효한 날짜 및 시간 형식이 필요합니다'),
  status: z.enum(['taken', 'missed', 'skipped']).describe('유효한 상태를 선택해주세요'),
  voiceRecorded: z.boolean().optional(),
  notes: z.string().max(1000, '메모가 너무 깁니다').optional().nullable(),
})

export type MedicationLogInput = z.infer<typeof medicationLogSchema>
