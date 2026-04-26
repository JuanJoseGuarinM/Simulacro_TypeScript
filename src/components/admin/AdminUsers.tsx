'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import type { ApiResponse } from '@/types/api';
import type { User, UserFormValues } from '@/types/user';
import type { Role, UserState } from '@/types/auth';

const roles: Role[] = ['ADMIN', 'MANAGER', 'EMPLOYEE'];
const states: UserState[] = ['ACTIVE', 'INACTIVE', 'SUSPENDED'];

const emptyUser: UserFormValues = {
  email: '',
  password: '',
  role: 'EMPLOYEE',
  state: 'ACTIVE',
};

type UsersResponse = ApiResponse<{
  users: User[];
}>;

type UserResponse = ApiResponse<{
  user: User;
}>;

export default function AdminUsers({ initialUsers }: { initialUsers: User[] }) {
  const { authFetch } = useAuth();
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [form, setForm] = useState<UserFormValues>(emptyUser);
  const [editingId, setEditingId] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function loadUsers() {
    const response = await authFetch('/api/users');
    const data = (await response.json().catch(() => null)) as UsersResponse | null;

    if (!response.ok || !data || !data.success) {
      setError(data?.message ?? 'No se pudieron cargar los usuarios');
      return;
    }

    setUsers(data.data.users);
    setError('');
  }

  function resetForm() {
    setForm(emptyUser);
    setEditingId('');
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!form.email || (!editingId && !form.password)) {
      setError('Correo y contrasena son obligatorios.');
      return;
    }

    const url = editingId ? `/api/users/${editingId}` : '/api/users';
    const method = editingId ? 'PUT' : 'POST';
    const body = editingId && !form.password ? { ...form, password: '' } : form;

    const response = await authFetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = (await response.json().catch(() => null)) as UserResponse | null;

    if (!response.ok || !data || !data.success) {
      setError(data?.message ?? 'No se pudo guardar el usuario');
      return;
    }

    setMessage(data.message);
    resetForm();
    await loadUsers();
  }

  function startEdit(user: User) {
    setEditingId(user.id);
    setForm({
      email: user.email,
      password: '',
      role: user.role,
      state: user.state,
    });
    setError('');
    setMessage('');
  }

  async function removeUser(id: string) {
    const confirmed = window.confirm('Quieres eliminar este usuario?');

    if (!confirmed) {
      return;
    }

    const response = await authFetch(`/api/users/${id}`, {
      method: 'DELETE',
    });

    const data = (await response.json().catch(() => null)) as ApiResponse<Record<string, never>> | null;

    if (!response.ok || !data || !data.success) {
      setError(data?.message ?? 'No se pudo eliminar el usuario');
      return;
    }

    setMessage(data.message);
    if (editingId === id) {
      resetForm();
    }
    await loadUsers();
  }

  return (
    <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Gestion de usuarios</h2>
        <p className="text-sm text-slate-600">
          Crea, edita y elimina usuarios con sus roles y estados.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <input
          type="email"
          placeholder="Correo"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500"
        />
        <input
          type="password"
          placeholder={editingId ? 'Nueva contrasena opcional' : 'Contrasena'}
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500"
        />
        <select
          value={form.role}
          onChange={(event) =>
            setForm({ ...form, role: event.target.value as Role })
          }
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500"
        >
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
        <select
          value={form.state}
          onChange={(event) =>
            setForm({ ...form, state: event.target.value as UserState })
          }
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500"
        >
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

        <div className="md:col-span-4 flex gap-2">
          <button
            type="submit"
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
          >
            {editingId ? 'Actualizar usuario' : 'Crear usuario'}
          </button>
          {editingId ? (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancelar
            </button>
          ) : null}
        </div>
      </form>

      {error ? (
        <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      ) : null}

      {message ? (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          {message}
        </p>
      ) : null}

      <div className="space-y-3">
        {users.map((user) => (
          <article
            key={user.id}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold text-slate-900">{user.email}</p>
                <p className="text-sm text-slate-600">
                  {user.role} | {user.state}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(user)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => removeUser(user.id)}
                  className="rounded-lg border border-rose-200 px-3 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-50"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
