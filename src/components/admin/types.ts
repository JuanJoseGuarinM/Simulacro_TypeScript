import type { User } from '@/types/user';

export type Schedule = {
  id: string;
  userId: string;
  user?: User;
  start: string;
  end: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
};

export type ScheduleFormType = {
  userId: string;
  start: string;
  end: string;
};
