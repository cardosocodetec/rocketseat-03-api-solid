import { FastifyInstance } from 'fastify'
import { register } from '@/http/controllers/users/register'
import { authenticate } from '@/http/controllers/users/authenticate'
import { profile } from '@/http/controllers/users/profile'
import { verifyJWT } from '@/http/middlewares/verify-jwt'
import { refresh } from './refrest'

export async function usersRoutes(app: FastifyInstance) {
  app.post('/', register)
  app.post('/sessions', authenticate)
  app.patch('/token/refresh', refresh)

  /** Authenticate  */

  app.get('/me', { onRequest: [verifyJWT] }, profile)
}
