import { ConflictError } from '#shared/domain/errors/domain.errors.ts';
import { UserEntity } from '#users/domain/entities/user.entity.ts';
import { InMemoryUserRepository } from '#users/infrastructure/repositories/in-memory-user.repository.ts';

describe('InMemoryUserRepository', () => {
  const user = UserEntity.create({ name: 'Ana López', email: 'ana@example.com' });

  test('should find a saved user by email', async () => {
    const repository = new InMemoryUserRepository();

    await repository.save(user);

    await expect(repository.findByEmail(user.email)).resolves.toBe(user);
  });

  test('should return undefined for an unknown email', async () => {
    const repository = new InMemoryUserRepository();
    await repository.save(user);

    await expect(repository.findByEmail('bob@example.com')).resolves.toBeUndefined();
  });

  test('should reject a duplicated email and keep the original user', async () => {
    const repository = new InMemoryUserRepository();
    await repository.save(user);
    const duplicate = UserEntity.create({ name: 'Maria', email: user.email });

    await expect(repository.save(duplicate)).rejects.toThrow(ConflictError);
    await expect(repository.findByEmail(user.email)).resolves.toBe(user);
  });
});
