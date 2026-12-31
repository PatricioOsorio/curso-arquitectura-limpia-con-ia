import { ValidationError } from '#shared/domain/errors/domain.errors.ts';

type IUserProps = Pick<UserEntity, 'name' | 'email'>;

export class UserEntity {
  readonly name: string;
  readonly email: string;

  private constructor(props: IUserProps) {
    this.name = props.name;
    this.email = props.email;
    Object.freeze(this);
  }

  static create(user: IUserProps): UserEntity {
    const name = user.name.trim();
    const email = user.email.trim().toLowerCase();

    if (!name) throw new ValidationError('Name is required');
    if (!email.includes('@')) throw new ValidationError('Email should be a correct format');

    return new UserEntity({ name, email });
  }
}
