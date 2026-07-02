import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'

const getDatabasePath = (): string => {
  const env = process.env.NODE_ENV || 'development'
  const dbPath = process.env.DATABASE_URL || (env === 'production' ? '/app/data/eldercare.db' : './eldercare.db')
  return dbPath
}

let sqlite: Database.Database | null = null
let dbInstance: ReturnType<typeof drizzle<typeof schema>> | null = null
let initError: Error | null = null

const initializeDatabase = (): ReturnType<typeof drizzle<typeof schema>> => {
  if (initError) {
    throw initError
  }

  if (dbInstance) {
    return dbInstance
  }

  try {
    const dbPath = getDatabasePath()
    sqlite = new Database(dbPath)
    sqlite.pragma('journal_mode = WAL')
    sqlite.pragma('foreign_keys = ON')
    dbInstance = drizzle(sqlite, { schema })
    return dbInstance
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    initError = new Error(`Database initialization failed: ${errorMessage}`)
    throw initError
  }
}

export const db = new Proxy({} as ReturnType<typeof drizzle<typeof schema>>, {
  get(_, prop) {
    const instance = initializeDatabase()
    return Reflect.get(instance, prop)
  },
})

export type Database = typeof db
