import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'

const getDatabasePath = () => {
  const env = process.env.NODE_ENV || 'development'
  return env === 'production' ? '/app/data/eldercare.db' : './eldercare.db'
}

let sqlite: Database.Database | null = null
let dbInstance: ReturnType<typeof drizzle> | null = null

const initializeDatabase = () => {
  if (dbInstance) return dbInstance

  try {
    sqlite = new Database(getDatabasePath())
    sqlite.pragma('journal_mode = WAL')
    sqlite.pragma('foreign_keys = ON')
    dbInstance = drizzle(sqlite, { schema })
  } catch (error) {
    console.error('Failed to initialize database:', error)
  }

  return dbInstance as any
}

export const db = new Proxy({} as any, {
  get(_, prop) {
    const instance = initializeDatabase()
    return Reflect.get(instance, prop)
  },
})

export type Database = typeof db
