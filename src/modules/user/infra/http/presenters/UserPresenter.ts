import { User } from '@modules/user/domain/entities/User';

export interface UserPresenter {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export function toUserPresenter(user: User): UserPresenter {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

export function toUserListPresenter(users: User[]): UserPresenter[] {
  return users.map(toUserPresenter);
}
