import { PrismaCheckInRepository } from '@/repositories/prisma/prisma-check-in-repository'
import { PrismaGymsRepository } from '@/repositories/prisma/prisma-gyms-respository'
import { CheckInUseCase } from '../check-in'

export function makeCheckInsUseCase() {
  const checkInsRepository = new PrismaCheckInRepository()
  const gymsRepository = new PrismaGymsRepository()
  const sut = new CheckInUseCase(checkInsRepository, gymsRepository)
  return sut
}
