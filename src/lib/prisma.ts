import 'dotenv/config'
import { PrismaClient } from 'generated/prisma'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'
import { env } from '@/env'

interface CreatePrismaClientOptions {
  schema?: string
  logQueries?: boolean
}

function parseSchemaFromUrl(url: string): { url: string; schema?: string } {
  const parsed = new URL(url)
  const schema = parsed.searchParams.get('schema') ?? undefined
  parsed.searchParams.delete('schema')
  return { url: parsed.toString(), schema }
}

function createPrismaClient(
  options: CreatePrismaClientOptions = {},
): PrismaClient {
  const { logQueries } = options
  const parsed = parseSchemaFromUrl(env.DATABASE_URL)
  const schema = options.schema ?? parsed.schema
  const pool: Pool = new Pool({
    connectionString: parsed.url,
    ...(schema && { options: `-c search_path="${schema}"` }),
  })
  const adapter: PrismaPg = new PrismaPg(pool, schema ? { schema } : undefined)
  return new PrismaClient({
    log: logQueries ?? ['dev'].includes(env.NODE_ENV) ? ['query'] : [],
    adapter,
  })
}

export const prisma: PrismaClient = createPrismaClient()

export { createPrismaClient }
