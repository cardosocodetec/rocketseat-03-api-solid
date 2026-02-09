import { FetchUserCheckInsHistoryUseCase } from '../fecth-user-check-ins-history'
import { PrismaCheckInRepository } from '@/repositories/prisma/prisma-check-in-repository'

export function makeFetchUserCheckInsHistoryUseCase() {
  const checkInsRepository = new PrismaCheckInRepository()
  const sut = new FetchUserCheckInsHistoryUseCase(checkInsRepository)
  return sut
}
