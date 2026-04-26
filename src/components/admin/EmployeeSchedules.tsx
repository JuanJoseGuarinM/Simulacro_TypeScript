'use client';

import { useSchedules } from '@/hooks/useSchedules';
import ScheduleList from './ScheduleList';

export default function EmployeeSchedules() {
  const { schedules, loading, error } = useSchedules();

  if (loading) {
    return <p className="text-sm text-slate-600">Cargando horarios...</p>;
  }

  return (
    <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Mis horarios</h2>
        <p className="text-sm text-slate-600">Aqui puedes ver tus horarios asignados.</p>
      </div>

      {error ? (
        <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      ) : null}

      <ScheduleList schedules={schedules} />
    </div>
  );
}
