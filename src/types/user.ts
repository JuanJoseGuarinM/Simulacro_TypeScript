import type { Role, UserState } from './auth';

export type User = {
  id: string;
  email: string;
  role: Role;
  state: UserState;
  createdAt: string;
  updatedAt: string;
};

export type UserFormValues = {
  email: string;
  password: string;
  role: Role;
  state: UserState;
};
