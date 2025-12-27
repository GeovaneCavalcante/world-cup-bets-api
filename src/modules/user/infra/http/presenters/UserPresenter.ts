import { User } from '@modules/user/domain/entities/User';

export interface UserPresenter {
  id: string;
  name: string;
  surname: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export function toUserPresenter(user: User): UserPresenter {
  return {
    id: user.id,
    name: user.name,
    surname: user.surname,
    email: user.email,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

export function toUserListPresenter(users: User[]): UserPresenter[] {
  return users.map(toUserPresenter);
}
