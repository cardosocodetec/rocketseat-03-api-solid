import { expect, describe, it, beforeEach } from 'vitest'
import { InMemoryUsersRepository } from '@/repositories/in-memory/in-memory-users-repository'
import { hash } from 'bcryptjs'
import { GetUserProfileUseCase } from '../get-user-profile'
import { ResourceNotFoundError } from '../erros/resource-not-found-error'

let usersRepository: InMemoryUsersRepository
let sut: GetUserProfileUseCase

describe('Get User Profile Use Case', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    sut = new GetUserProfileUseCase(usersRepository)
  })
  it('should be able to get user profile', async () => {
    const password_hash = await hash('123456', 10)

    const { id: userId } = await usersRepository.create({
      name: 'John Doe',
      email: 'test@gamil.com',
      password_hash,
    })

    const { user } = await sut.execute({
      userId,
    })

    expect(user.id).toEqual(expect.any(String))
    expect(user.name).toEqual('John Doe')
  })
  it('should not be able to get user profile with wrong userId', async () => {
    const password_hash = await hash('123456', 10)

    await usersRepository.create({
      name: 'John Doe',
      email: 'test@gamil.com',
      password_hash,
    })

    await expect(() =>
      sut.execute({
        userId: 'non-existing-user-id',
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
