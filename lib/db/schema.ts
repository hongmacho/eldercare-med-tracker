import { sqliteTable, text, integer, index } from 'drizzle-orm/sqlite-core'
import { relations } from 'drizzle-orm'

// 사용자 테이블
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  phoneNumber: text('phone_number').unique().notNull(),
  name: text('name').notNull(),
  role: text('role', { enum: ['elderly', 'caregiver'] }).notNull(),
  birthYear: integer('birth_year'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
})

// 약물 테이블
export const medications = sqliteTable('medications', {
  id: text('id').primaryKey(),
  elderlyId: text('elderly_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  dosage: text('dosage'),
  frequency: text('frequency'),
  timeOfDay: text('time_of_day', {
    enum: ['morning', 'lunch', 'dinner', 'custom'],
  }).notNull(),
  customTime: text('custom_time'),
  notes: text('notes'),
  qrCode: text('qr_code'),
  imageUrl: text('image_url'),
  isActive: integer('is_active', { mode: 'boolean' }).default(true),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
})

// 복약 기록 테이블
export const medicationLogs = sqliteTable(
  'medication_logs',
  {
    id: text('id').primaryKey(),
    medicationId: text('medication_id')
      .notNull()
      .references(() => medications.id, { onDelete: 'cascade' }),
    elderlyId: text('elderly_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    takenAt: integer('taken_at', { mode: 'timestamp' }).notNull(),
    recordedAt: integer('recorded_at', { mode: 'timestamp' }).notNull(),
    status: text('status', {
      enum: ['taken', 'missed', 'skipped'],
    }).notNull(),
    voiceRecorded: integer('voice_recorded', { mode: 'boolean' }).default(false),
    notes: text('notes'),
    createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
  },
  (table) => ({
    idxMedicationLogsElderlTaken: index('idx_medication_logs_elderly_taken').on(
      table.elderlyId,
      table.takenAt
    ),
    idxUniqueDailyMed: index('idx_unique_daily_med').on(
      table.medicationId,
      table.elderlyId,
      table.takenAt
    ),
  })
)

// 정기 복용 설정 테이블
export const medicationSchedules = sqliteTable('medication_schedules', {
  id: text('id').primaryKey(),
  medicationId: text('medication_id')
    .notNull()
    .references(() => medications.id, { onDelete: 'cascade' }),
  elderlyId: text('elderly_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  scheduledTime: text('scheduled_time').notNull(),
  frequency: text('frequency', {
    enum: ['daily', 'weekdays', 'weekends', 'custom'],
  }).notNull(),
  customDays: text('custom_days'),
  repeatPattern: text('repeat_pattern'),
  enableNotification: integer('enable_notification', { mode: 'boolean' }).default(true),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// 보호자 관계 테이블
export const caregiverRelations = sqliteTable('caregiver_relations', {
  id: text('id').primaryKey(),
  elderlyId: text('elderly_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  caregiverId: text('caregiver_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  permissionLevel: text('permission_level', {
    enum: ['view_only', 'edit'],
  }).default('view_only'),
  invitationCode: text('invitation_code').unique(),
  sharedAt: integer('shared_at', { mode: 'timestamp' }).notNull(),
  revokedAt: integer('revoked_at', { mode: 'timestamp' }),
})

// 알림 로그 테이블
export const notificationLogs = sqliteTable('notification_logs', {
  id: text('id').primaryKey(),
  elderlyId: text('elderly_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  caregiverId: text('caregiver_id').references(() => users.id, { onDelete: 'set null' }),
  medicationId: text('medication_id').references(() => medications.id, { onDelete: 'set null' }),
  eventType: text('event_type', {
    enum: ['taken', 'missed', 'emergency', 'reminder'],
  }).notNull(),
  sentAt: integer('sent_at', { mode: 'timestamp' }).notNull(),
  readAt: integer('read_at', { mode: 'timestamp' }),
  details: text('details'),
})

// 긴급 연락처 테이블
export const emergencyContacts = sqliteTable('emergency_contacts', {
  id: text('id').primaryKey(),
  elderlyId: text('elderly_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  contactName: text('contact_name').notNull(),
  phoneNumber: text('phone_number').notNull(),
  relationship: text('relationship'),
  priority: integer('priority'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// 감시 로그 테이블
export const auditLogs = sqliteTable('audit_logs', {
  id: text('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  action: text('action').notNull(),
  targetId: text('target_id'),
  targetType: text('target_type'),
  timestamp: integer('timestamp', { mode: 'timestamp' }).notNull(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
})

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  medications: many(medications),
  medicationLogs: many(medicationLogs),
  caregiverRelations: many(caregiverRelations),
  emergencyContacts: many(emergencyContacts),
}))

export const medicationsRelations = relations(medications, ({ one, many }) => ({
  elderly: one(users, {
    fields: [medications.elderlyId],
    references: [users.id],
  }),
  logs: many(medicationLogs),
  schedules: many(medicationSchedules),
}))

export const medicationLogsRelations = relations(medicationLogs, ({ one }) => ({
  medication: one(medications, {
    fields: [medicationLogs.medicationId],
    references: [medications.id],
  }),
  elderly: one(users, {
    fields: [medicationLogs.elderlyId],
    references: [users.id],
  }),
}))

export const caregiverRelationsRelations = relations(caregiverRelations, ({ one }) => ({
  elderly: one(users, {
    fields: [caregiverRelations.elderlyId],
    references: [users.id],
  }),
  caregiver: one(users, {
    fields: [caregiverRelations.caregiverId],
    references: [users.id],
  }),
}))
