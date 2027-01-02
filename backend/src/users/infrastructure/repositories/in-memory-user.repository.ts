import { ConflictError } from '#shared/domain/errors/domain.errors.ts';
import type { UserEntity } from '#users/domain/entities/user.entity.ts';
import type { IUserRepository } from '#users/domain/repositories/user.repository.ts';

export class InMemoryUserRepository implements IUserRepository {
  private readonly users = new Map<string, UserEntity>();

  async findByEmail(email: string): Promise<UserEntity | undefined> {
    const user = this.users.get(email);

    return user;
  }

  async save(user: UserEntity): Promise<void> {
    if (this.users.has(user.email)) {
      throw new ConflictError('Email already exists');
    }

    this.users.set(user.email, user);
  }
}
