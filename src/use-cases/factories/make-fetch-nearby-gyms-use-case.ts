import { PrismaGymsRepository } from '@/repositories/prisma/prisma-gyms-respository'
import { FetchNearbyGymsUserCase } from '../fetch-nearby-gyms'

export function makeFetchNearbyGymsUseCase() {
  const gymsRepository = new PrismaGymsRepository()
  const sut = new FetchNearbyGymsUserCase(gymsRepository)
  return sut
}
