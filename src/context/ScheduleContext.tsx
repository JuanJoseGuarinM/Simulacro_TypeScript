'use client';

import { createContext, useEffect, useState, type ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';
import type { ApiResponse } from '@/types/api';
import type { Schedule, ScheduleFormType } from '@/components/admin/types';

type ScheduleContextValue = {
  schedules: Schedule[];
  loading: boolean;
  error: string;
  loadSchedules: () => Promise<void>;
  createSchedule: (values: ScheduleFormType) => Promise<{ success: boolean; message: string }>;
  updateSchedule: (
    id: string,
    values: ScheduleFormType
  ) => Promise<{ success: boolean; message: string }>;
  deleteSchedule: (id: string) => Promise<{ success: boolean; message: string }>;
};

type SchedulesResponse = ApiResponse<{
  schedules: Schedule[];
}>;

type ScheduleResponse = ApiResponse<{
  schedule: Schedule;
}>;

export const ScheduleContext = createContext<ScheduleContextValue | null>(null);

export function ScheduleProvider({ children }: { children: ReactNode }) {
  const { authFetch, user } = useAuth();
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadSchedules() {
    if (!user) {
      setSchedules([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const response = await authFetch('/api/schedules');
    const data = (await response.json().catch(() => null)) as SchedulesResponse | null;

    if (!response.ok || !data || !data.success) {
      setError(data?.message ?? 'No se pudieron cargar los horarios');
      setSchedules([]);
      setLoading(false);
      return;
    }

    setSchedules(data.data.schedules);
    setError('');
    setLoading(false);
  }

  useEffect(() => {
    let cancelled = false;

    async function startLoading() {
      if (!user) {
        setSchedules([]);
        setLoading(false);
        return;
      }

      const response = await authFetch('/api/schedules');
      const data = (await response.json().catch(() => null)) as SchedulesResponse | null;

      if (cancelled) {
        return;
      }

      if (!response.ok || !data || !data.success) {
        setError(data?.message ?? 'No se pudieron cargar los horarios');
        setSchedules([]);
        setLoading(false);
        return;
      }

      setSchedules(data.data.schedules);
      setError('');
      setLoading(false);
    }

    void startLoading();

    return () => {
      cancelled = true;
    };
  }, [authFetch, user]);

  async function createSchedule(values: ScheduleFormType) {
    const response = await authFetch('/api/schedules', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
    });

    const data = (await response.json().catch(() => null)) as ScheduleResponse | null;

    if (!response.ok || !data || !data.success) {
      return {
        success: false,
        message: data?.message ?? 'No se pudo crear el horario',
      };
    }

    await loadSchedules();

    return { success: true, message: data.message };
  }

  async function updateSchedule(id: string, values: ScheduleFormType) {
    const response = await authFetch(`/api/schedules/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
    });

    const data = (await response.json().catch(() => null)) as ScheduleResponse | null;

    if (!response.ok || !data || !data.success) {
      return {
        success: false,
        message: data?.message ?? 'No se pudo actualizar el horario',
      };
    }

    await loadSchedules();

    return { success: true, message: data.message };
  }

  async function deleteSchedule(id: string) {
    const response = await authFetch(`/api/schedules/${id}`, {
      method: 'DELETE',
    });

    const data = (await response.json().catch(() => null)) as ApiResponse<Record<string, never>> | null;

    if (!response.ok || !data || !data.success) {
      return {
        success: false,
        message: data?.message ?? 'No se pudo eliminar el horario',
      };
    }

    await loadSchedules();

    return { success: true, message: data.message };
  }

  return (
    <ScheduleContext.Provider
      value={{
        schedules,
        loading,
        error,
        loadSchedules,
        createSchedule,
        updateSchedule,
        deleteSchedule,
      }}
    >
      {children}
    </ScheduleContext.Provider>
  );
}
