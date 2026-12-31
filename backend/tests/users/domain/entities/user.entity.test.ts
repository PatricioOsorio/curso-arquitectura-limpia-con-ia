import { UserEntity } from '#users/domain/entities/user.entity.ts';

describe('UserEntity', () => {
  test('Create user and normalize name and email', () => {
    const userMock: UserEntity = {
      name: 'Ana López',
      email: 'ana@example.com',
    };

    const userCreated = UserEntity.create({
      name: `  ${userMock.name}   `,
      email: `${userMock.email.toUpperCase()}   `,
    });

    expect(userCreated.name).toBe(userMock.name);
    expect(userCreated.email).toBe(userMock.email.toLowerCase());
  });
});
