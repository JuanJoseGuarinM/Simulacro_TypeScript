export type Role = 'ADMIN' | 'MANAGER' | 'EMPLOYEE';

export type UserState = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export type SessionUser = {
  id: string;
  email: string;
  role: Role;
  state: UserState;
};

export type LoginValues = {
  email: string;
  password: string;
};

export type RegisterValues = {
  email: string;
  password: string;
};
