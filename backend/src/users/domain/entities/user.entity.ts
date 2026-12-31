import { ValidationError } from '#shared/domain/errors/domain.errors.ts';

export class UserEntity {
  readonly name!: string;
  readonly email!: string;

  private constructor(user: UserEntity) {
    Object.assign(this, user);
    Object.freeze(this);
  }

  static create(user: UserEntity): UserEntity {
    const name = user.name.trim();
    const email = user.email.trim().toLocaleLowerCase();

    if (!name) throw new ValidationError('Name is required');
    if (!email.includes('@')) throw new ValidationError('Email should be a correct format');

    return new UserEntity(user);
  }
}
