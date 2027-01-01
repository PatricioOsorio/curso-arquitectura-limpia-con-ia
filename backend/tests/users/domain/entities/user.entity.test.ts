import { UserEntity } from '#users/domain/entities/user.entity.ts';

describe('UserEntity', () => {
  const userMock: UserEntity = {
    name: 'Ana López',
    email: 'ana@example.com',
  };
  test('should create user and normalize name and email', () => {
    const userCreated = UserEntity.create({
      name: `  ${userMock.name}   `,
      email: `${userMock.email.toUpperCase()}   `,
    });

    expect(userCreated.name).toBe(userMock.name);
    expect(userCreated.email).toBe(userMock.email.toLowerCase());
  });

  test.each(['', '   ', '\t\n'])('should reject an empty name %j', (name) => {
    expect(() => UserEntity.create({ name, email: userMock.email })).toThrow(/required/i);
  });

  test.each(['correo1', '  inv.com', 'test.mm.q.com'])('should reject wrong mail %j', (email) => {
    expect(() => UserEntity.create({ name: userMock.name, email })).toThrow(/correct/i);
  });

  test('should not allow mutable the instance', () => {
    const user = UserEntity.create(userMock);

    expect(Reflect.set(user, 'name', 'Maria')).toBe(false);
  });
});
