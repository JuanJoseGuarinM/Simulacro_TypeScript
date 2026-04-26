'use client';

import type { User } from '@/types/user';
import type { ScheduleFormType } from './types';

type Props = {
  schedule: ScheduleFormType;
  setSchedule: React.Dispatch<React.SetStateAction<ScheduleFormType>>;
  users: User[];
  isEditing: boolean;
  error: string;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
};

export default function ScheduleForm({
  schedule,
  setSchedule,
  users,
  isEditing,
  error,
  onSubmit,
  onCancel,
}: Props) {
  function updateField(name: keyof ScheduleFormType, value: string) {
    setSchedule((current) => ({
      ...current,
      [name]: value,
    }));
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            {isEditing ? 'Editar horario' : 'Crear horario'}
          </h3>
          <p className="text-sm text-slate-600">
            Selecciona una persona y define su rango de tiempo.
          </p>
        </div>

        {isEditing ? (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white"
          >
            Cancelar
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Usuario</span>
          <select
            value={schedule.userId}
            onChange={(event) => updateField('userId', event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500"
          >
            <option value="">Selecciona un usuario</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.email}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Inicio</span>
          <input
            type="datetime-local"
            value={schedule.start}
            onChange={(event) => updateField('start', event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Fin</span>
          <input
            type="datetime-local"
            value={schedule.end}
            onChange={(event) => updateField('end', event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500"
          />
        </label>
      </div>

      {error ? (
        <p className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      ) : null}

      <div className="mt-4 flex justify-end">
        <button
          type="submit"
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
        >
          {isEditing ? 'Actualizar horario' : 'Guardar horario'}
        </button>
      </div>
    </form>
  );
}
