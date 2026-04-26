'use client';

import { useEffect, useState } from 'react';
import ScheduleForm from './ScheduleForm';
import ScheduleList from './ScheduleList';
import type { ScheduleFormType } from './types';
import type { ApiResponse } from '@/types/api';
import type { User } from '@/types/user';
import { useAuth } from '@/hooks/useAuth';
import { useSchedules } from '@/hooks/useSchedules';

const emptyForm: ScheduleFormType = {
  userId: '',
  start: '',
  end: '',
};

type UsersResponse = ApiResponse<{
  users: User[];
}>;

function toInputDate(dateText: string) {
  const date = new Date(dateText);
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

export default function AdminSchedules() {
  const { authFetch } = useAuth();
  const { schedules, error, createSchedule, updateSchedule, deleteSchedule } = useSchedules();
  const [schedule, setSchedule] = useState<ScheduleFormType>(emptyForm);
  const [users, setUsers] = useState<User[]>([]);
  const [editingId, setEditingId] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    async function loadUsers() {
      const response = await authFetch('/api/users');
      const data = (await response.json().catch(() => null)) as UsersResponse | null;

      if (response.ok && data && data.success) {
        setUsers(data.data.users);
      }
    }

    void loadUsers();
  }, [authFetch]);

  function resetForm() {
    setSchedule(emptyForm);
    setEditingId('');
    setFormError('');
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');
    setFormError('');

    if (!schedule.userId || !schedule.start || !schedule.end) {
      setFormError('Completa todos los campos.');
      return;
    }

    if (new Date(schedule.start) >= new Date(schedule.end)) {
      setFormError('La fecha de inicio debe ser menor que la fecha de fin.');
      return;
    }

    const result = editingId
      ? await updateSchedule(editingId, schedule)
      : await createSchedule(schedule);

    if (!result.success) {
      setFormError(result.message);
      return;
    }

    setMessage(result.message);
    resetForm();
  }

  function handleEdit(id: string) {
    const selected = schedules.find((item) => item.id === id);

    if (!selected) {
      return;
    }

    setEditingId(selected.id);
    setSchedule({
      userId: selected.userId,
      start: toInputDate(selected.start),
      end: toInputDate(selected.end),
    });
    setFormError('');
    setMessage('');
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm('Quieres eliminar este horario?');

    if (!confirmed) {
      return;
    }

    const result = await deleteSchedule(id);

    if (!result.success) {
      setFormError(result.message);
      return;
    }

    setMessage(result.message);
    if (editingId === id) {
      resetForm();
    }
  }

  return (
    <div className="space-y-5">
      <ScheduleForm
        schedule={schedule}
        setSchedule={setSchedule}
        users={users}
        isEditing={Boolean(editingId)}
        error={formError || error}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />

      {message ? (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          {message}
        </p>
      ) : null}

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <h3 className="mb-3 text-lg font-semibold text-slate-900">Horarios</h3>
        <ScheduleList
          schedules={schedules}
          onEdit={(item) => handleEdit(item.id)}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
