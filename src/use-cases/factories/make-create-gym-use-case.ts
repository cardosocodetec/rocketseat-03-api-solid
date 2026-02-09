import { PrismaGymsRepository } from '@/repositories/prisma/prisma-gyms-respository'
import { CreateGymUseCase } from '../create-gym'

export function makeCreateGymsUseCase() {
  const gymsRepository = new PrismaGymsRepository()
  const sut = new CreateGymUseCase(gymsRepository)
  return sut
}
