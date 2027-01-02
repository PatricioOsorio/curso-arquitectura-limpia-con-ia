import { ValidationError } from '#shared/domain/errors/domain.errors.ts';
import { UserEntity } from '#users/domain/entities/user.entity.ts';

describe('UserEntity', () => {
  const validUser = {
    name: 'Ana López',
    email: 'ana@example.com',
  };

  test('should create user and normalize name and email', () => {
    const userCreated = UserEntity.create({
      name: `  ${validUser.name}   `,
      email: `${validUser.email.toUpperCase()}   `,
    });

    expect(userCreated.name).toBe(validUser.name);
    expect(userCreated.email).toBe(validUser.email);
  });

  test.each(['', '   ', '\t\n'])('should reject an empty name %j', (name) => {
    expect(() => UserEntity.create({ name, email: validUser.email })).toThrow(ValidationError);
  });

  test.each(['', 'inv.com'])('should reject an email without @ %j', (email) => {
    expect(() => UserEntity.create({ name: validUser.name, email })).toThrow(ValidationError);
  });

  test('should not allow mutating the instance', () => {
    const user = UserEntity.create(validUser);

    expect(Reflect.set(user, 'name', 'Maria')).toBe(false);
  });
});
