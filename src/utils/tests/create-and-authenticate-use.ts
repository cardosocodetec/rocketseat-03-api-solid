import { prisma } from '@/lib/prisma'
import { FastifyInstance } from 'fastify'
import bcrypt from 'bcryptjs'
import request from 'supertest'

export async function createAndAuthenticateUse(
  app: FastifyInstance,
  isAdmin = false,
) {
  const password_hash = await bcrypt.hash('123456', 10)

  const user = await prisma.user.create({
    data: {
      name: 'John Doe',
      email: 'testAdmin@exemple.com',
      password_hash,
      role: isAdmin ? 'ADMIN' : 'MEMBER',
    },
  })

  const authResponse = await request(app.server).post('/users/sessions').send({
    email: user.email,
    password: '123456',
  })

  const { token } = authResponse.body

  return { token }
}
