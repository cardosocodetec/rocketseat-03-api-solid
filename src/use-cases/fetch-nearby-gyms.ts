import { Gym } from 'generated/prisma'
import { GymsRepository } from '@/repositories/gyms-repository'

interface FetchNearbyGymsUserCaseRequest {
  userLatitude: number
  userLongitude: number
}

interface FetchNearbyGymsUserCaseResponse {
  gyms: Gym[]
}

export class FetchNearbyGymsUserCase {
  constructor(private gymsRepository: GymsRepository) {}

  async execute({
    userLatitude,
    userLongitude,
  }: FetchNearbyGymsUserCaseRequest): Promise<FetchNearbyGymsUserCaseResponse> {
    const gyms = await this.gymsRepository.findManyNearby({
      latitude: userLatitude,
      longitude: userLongitude,
    })

    return { gyms }
  }
}
