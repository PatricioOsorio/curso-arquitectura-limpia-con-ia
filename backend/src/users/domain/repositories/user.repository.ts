import type { UserEntity } from '../entities/user.entity.ts';

export interface UserRepository {
  findByEmail(email: string): Promise<UserEntity | undefined>;
  save(user: UserEntity): Promise<boolean>;
}
