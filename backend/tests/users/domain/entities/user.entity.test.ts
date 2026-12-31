import { UserEntity } from '#users/domain/entities/user.entity.ts';

describe('UserEntity', () => {
  const userMock: UserEntity = {
    name: 'Ana López',
    email: 'ana@example.com',
  };
  test('Create user and normalize name and email', () => {
    const userCreated = UserEntity.create({
      name: `  ${userMock.name}   `,
      email: `${userMock.email.toUpperCase()}   `,
    });

    expect(userCreated.name).toBe(userMock.name);
    expect(userCreated.email).toBe(userMock.email.toLowerCase());
  });

  test.each(['', '   ', '\t\n'])('reject empty name %j', (name) => {
    expect(() => UserEntity.create({ name, email: 'ana@example.com' })).toThrow(/required/i);
  });

  test.each(['co']);
});
