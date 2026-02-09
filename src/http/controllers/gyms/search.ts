import { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { makeSearchGymsUseCase } from '@/use-cases/factories/make-search-gyms-use-case'

export async function search(request: FastifyRequest, reply: FastifyReply) {
  const searchGymsQuerySchena = z.object({
    q: z.string(),
    page: z.coerce.number().min(1).default(1),
  })
  const { page, q } = searchGymsQuerySchena.parse(request.query)

  const sut = makeSearchGymsUseCase()

  const { gyms } = await sut.execute({
    page,
    query: q,
  })
  return reply.status(200).send({ gyms })
}
