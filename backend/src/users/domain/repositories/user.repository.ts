import type { UserEntity } from '../entities/user.entity.ts';

export interface IUserRepository {
  findByEmail(email: string): Promise<UserEntity | undefined>;
  save(user: UserEntity): Promise<void>;
}
