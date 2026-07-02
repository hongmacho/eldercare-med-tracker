import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'

const getDatabasePath = () => {
  const env = process.env.NODE_ENV || 'development'
  return env === 'production' ? '/app/data/eldercare.db' : './eldercare.db'
}

const sqlite = new Database(getDatabasePath())
sqlite.pragma('journal_mode = WAL')
sqlite.pragma('foreign_keys = ON')

export const db = drizzle(sqlite, { schema })

export type Database = typeof db
