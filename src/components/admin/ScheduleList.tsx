'use client';

import type { Schedule } from './types';

type Props = {
  schedules: Schedule[];
  onEdit?: (schedule: Schedule) => void;
  onDelete?: (id: string) => void;
};

export default function ScheduleList({ schedules, onEdit, onDelete }: Props) {
  if (schedules.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-600">
        No hay horarios registrados todavia.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {schedules.map((schedule) => (
        <article
          key={schedule.id}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h4 className="text-base font-semibold text-slate-900">
                  {schedule.user?.email ?? schedule.userId}
                </h4>
                <span className="rounded-full bg-sky-100 px-2 py-1 text-xs font-medium text-sky-700">
                  Activo
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 text-sm text-slate-600 md:grid-cols-2">
                <p>
                  <span className="font-medium text-slate-800">Inicio:</span>{' '}
                  {new Date(schedule.start).toLocaleString()}
                </p>
                <p>
                  <span className="font-medium text-slate-800">Fin:</span>{' '}
                  {new Date(schedule.end).toLocaleString()}
                </p>
              </div>
            </div>

            {onEdit && onDelete ? (
              <div className="flex flex-shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(schedule)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(schedule.id)}
                  className="rounded-lg border border-rose-200 px-3 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-50"
                >
                  Eliminar
                </button>
              </div>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
