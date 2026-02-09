import { FastifyReply, FastifyRequest } from 'fastify'
import { makeGetUserMetricsUseCase } from '@/use-cases/factories/make-get-user-metrics-use-case'

export async function metric(request: FastifyRequest, reply: FastifyReply) {
  const sut = makeGetUserMetricsUseCase()

  const { checkInsCount } = await sut.execute({
    userId: request.user.sub,
  })
  return reply.status(200).send({ checkInsCount })
}
