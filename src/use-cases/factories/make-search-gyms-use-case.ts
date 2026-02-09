import { PrismaGymsRepository } from '@/repositories/prisma/prisma-gyms-respository'
import { SearchGymsUseCase } from '../search-gyms'

export function makeSearchGymsUseCase() {
  const gymsRepository = new PrismaGymsRepository()
  const sut = new SearchGymsUseCase(gymsRepository)
  return sut
}
