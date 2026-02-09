import { expect, describe, it, beforeEach } from 'vitest'
import { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository'
import { FetchNearbyGymsUserCase } from '../fetch-nearby-gyms'

let GymsRepository: InMemoryGymsRepository

let sut: FetchNearbyGymsUserCase

describe('Fetch Nearby Gyms Use Case', () => {
  beforeEach(() => {
    GymsRepository = new InMemoryGymsRepository()
    sut = new FetchNearbyGymsUserCase(GymsRepository)
  })

  it('should be able to fetch nearby gyms', async () => {
    await GymsRepository.create({
      title: 'Near Gym',
      description: null,
      phone: null,
      latitude: -12.9745512,
      longitude: -38.5112511,
    })

    await GymsRepository.create({
      title: 'Far Gym',
      description: null,
      phone: null,
      latitude: -12.7692625,
      longitude: -38.330155,
    })

    const { gyms } = await sut.execute({
      userLatitude: -12.9745512,
      userLongitude: -38.5112511,
    })
    expect(gyms).toHaveLength(1)
    expect(gyms).toEqual([expect.objectContaining({ title: 'Near Gym' })])
  })
})
