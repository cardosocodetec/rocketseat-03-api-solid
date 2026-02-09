import { FastifyInstance } from 'fastify'
import { usersRoutes } from './controllers/users/routes'
import { gymsRoutes } from './controllers/gyms/routes'
import { checkInsRoutes } from './controllers/check-ins/routes'

export async function appRoutes(app: FastifyInstance) {
  await app.register(usersRoutes, { prefix: '/users' })
  await app.register(gymsRoutes, { prefix: '/gyms' })
  await app.register(checkInsRoutes, { prefix: '/check-ins' })
}
