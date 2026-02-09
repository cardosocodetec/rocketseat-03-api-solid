import 'dotenv/config'
import { execSync } from 'node:child_process'
import { Environment } from 'vitest/environments'
import { randomUUID } from 'node:crypto'
import { PrismaClient } from 'generated/prisma'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'
import { env } from '@/env'

export default <Environment>{
  name: 'prisma',
  transformMode: 'ssr',
  async setup() {
    const schema = 'test_' + randomUUID().replace(/-/g, '')
    const testDatabaseUrl = process.env.DATABASE_URL_TEST
    const schemaUrl = testDatabaseUrl + `?schema=${schema}`

    const pool = new Pool({ connectionString: testDatabaseUrl })
    const adapter = new PrismaPg(pool)
    const prisma = new PrismaClient({ adapter })
    await prisma.$executeRawUnsafe(`CREATE SCHEMA IF NOT EXISTS "${schema}"`)
    await prisma.$disconnect()
    await pool.end()

    execSync(`npx prisma db push --accept-data-loss`, {
      env: { ...process.env, DATABASE_URL: schemaUrl },
      stdio: 'inherit',
    })

    process.env.DATABASE_URL = schemaUrl
    env.DATABASE_URL = schemaUrl

    return {
      async teardown() {
        const pool = new Pool({ connectionString: testDatabaseUrl })
        const adapter = new PrismaPg(pool)
        const prisma = new PrismaClient({ adapter })
        try {
          await prisma.$executeRawUnsafe(
            `DROP SCHEMA IF EXISTS "${schema}" CASCADE`,
          )
        } catch (error) {}
        await prisma.$disconnect()
        await pool.end()
      },
    }
  },
}
