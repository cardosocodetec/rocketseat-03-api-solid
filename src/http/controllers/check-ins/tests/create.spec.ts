import request from 'supertest'
import { app } from '@/app'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createAndAuthenticateUse } from '@/utils/tests/create-and-authenticate-use'
import { prisma } from '@/lib/prisma'
import { randomUUID } from 'node:crypto'

describe('Create Check-in (e2e)', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('should be able to create a check-in', async () => {
    const { token } = await createAndAuthenticateUse(app)

    const gym = await prisma.gym.create({
      data: {
        id: randomUUID(),
        title: 'JavaScript Gym',
        latitude: -23.6821608,
        longitude: -46.5957699,
      },
    })
    const response = await request(app.server)
      .post(`/check-ins/gyms/${gym.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        latitude: -23.6821608,
        longitude: -46.5957699,
      })

    console.log(response.body)
    expect(response.statusCode).toBe(201)
  })
})
