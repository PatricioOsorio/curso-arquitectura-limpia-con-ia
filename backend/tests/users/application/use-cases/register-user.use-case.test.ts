import { ConflictError } from '#shared/domain/errors/domain.errors.ts';
import { RegisterUserUseCase } from '#users/application/use-cases/register-user.use-case.ts';
import { UserEntity } from '#users/domain/entities/user.entity.ts';
import { InMemoryUserRepository } from '#users/infrastructure/repositories/in-memory-user.repository.ts';

describe('RegisterUserUseCase', () => {
  test('should persist and return the registered user', async () => {
    const repository = new InMemoryUserRepository();
    const useCase = new RegisterUserUseCase(repository);

    const user = await useCase.execute({ name: 'Ana López', email: ' ANA@Example.com ' });

    expect(user).toEqual({ name: 'Ana López', email: 'ana@example.com' });
    await expect(repository.findByEmail('ana@example.com')).resolves.toBe(user);
  });

  test('should reject an already registered email written differently', async () => {
    const repository = new InMemoryUserRepository();
    const existing = UserEntity.create({ name: 'Ana López', email: 'ana@example.com' });
    await repository.save(existing);
    const useCase = new RegisterUserUseCase(repository);

    const result = useCase.execute({ name: 'Maria', email: ' ANA@Example.com ' });

    await expect(result).rejects.toThrow(ConflictError);
    await expect(repository.findByEmail('ana@example.com')).resolves.toBe(existing);
  });
});
