import { expect, describe, it, beforeEach } from 'vitest'
import { InMemoryUsersRepository } from '@/repositories/in-memory/in-memory-users-repository'
import { AuthenticateUseCase } from '../authenticate'
import { hash } from 'bcryptjs'
import { InvalidCredentialsError } from '../erros/invalid-credentials-error'

let usersRepository: InMemoryUsersRepository
let sut: AuthenticateUseCase

describe('Authenticate Use Case', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    sut = new AuthenticateUseCase(usersRepository)
  })
  it('should be able to authenticate', async () => {
    const password_hash = await hash('123456', 10)

    await usersRepository.create({
      name: 'John Doe',
      email: 'test@gamil.com',
      password_hash,
    })

    const { user } = await sut.execute({
      email: 'test@gamil.com',
      password: '123456',
    })
    expect(user.id).toEqual(expect.any(String))
  })
  it('should not be able to authenticate with wrong email', async () => {
    const password_hash = await hash('123456', 10)

    await usersRepository.create({
      name: 'John Doe',
      email: 'test@gamil.com',
      password_hash,
    })

    await expect(() =>
      sut.execute({
        email: 'test2@gamil.com',
        password: '123456',
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })

  it('should not be able to authenticate with wrong password', async () => {
    const password_hash = await hash('123456', 10)

    await usersRepository.create({
      name: 'John Doe',
      email: 'test@gamil.com',
      password_hash,
    })

    await expect(() =>
      sut.execute({
        email: 'test@gamil.com',
        password: '123123',
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })
})
