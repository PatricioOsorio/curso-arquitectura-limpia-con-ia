import { ConflictError } from '#shared/domain/errors/domain.errors.ts';
import { UserEntity } from '#users/domain/entities/user.entity.ts';
import type { IUserRepository } from '#users/domain/repositories/user.repository.ts';

export interface IRegisterUserInput {
  name: string;
  email: string;
}

export class RegisterUserUseCase {
  private readonly repository: IUserRepository;

  constructor(repository: IUserRepository) {
    this.repository = repository;
  }

  async execute(input: IRegisterUserInput): Promise<UserEntity> {
    const newUser = UserEntity.create({ name: input.name, email: input.email });

    if (await this.repository.findByEmail(newUser.email)) {
      throw new ConflictError('Email already exists');
    }

    await this.repository.save(newUser);
    return newUser;
  }
}
