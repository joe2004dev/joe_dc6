import Pagination from '@/Components/Pagination';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminUsersIndex({ users, filters, roles }) {
    const [search, setSearch] = useState(filters.search);

    const submit = (event) => {
        event.preventDefault();
        router.get(route('admin.users.index'), { search }, { preserveState: true, replace: true });
    };

    const updateRole = (userId, role) => {
        router.patch(route('admin.users.update', userId), { role }, { preserveScroll: true });
    };

    return (
        <AdminLayout title="User Access Control">
            <Head title="User Access Control" />

            <section className="panel p-8">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <form onSubmit={submit} className="flex flex-1 gap-3">
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search users..."
                            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                        />
                        <button
                            type="submit"
                            className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
                        >
                            Search
                        </button>
                    </form>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {roles.map((role) => (
                        <div key={role.value} className="rounded-3xl border border-slate-200 p-5">
                            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                                {role.label}
                            </p>
                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                {role.description}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {role.permissions.length ? role.permissions.map((permission) => (
                                    <span
                                        key={permission}
                                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                                    >
                                        {permission}
                                    </span>
                                )) : (
                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                                        Storefront only
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 overflow-x-auto">
                    <table className="min-w-full text-left text-sm">
                        <thead className="border-b border-slate-200 text-slate-400">
                            <tr>
                                <th className="pb-4">User</th>
                                <th className="pb-4">Role</th>
                                <th className="pb-4">Permissions</th>
                                <th className="pb-4">Orders</th>
                                <th className="pb-4">Joined</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.data.map((user) => (
                                <tr key={user.id} className="border-b border-slate-100 align-top">
                                    <td className="py-4">
                                        <p className="font-semibold text-slate-900">{user.name}</p>
                                        <p className="mt-1 text-sm text-slate-500">{user.email}</p>
                                        <p className="mt-1 text-sm text-slate-500">{user.phone || 'No phone number'}</p>
                                    </td>
                                    <td className="py-4">
                                        <select
                                            value={user.role}
                                            onChange={(event) => updateRole(user.id, event.target.value)}
                                            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                                        >
                                            {roles.map((role) => (
                                                <option key={role.value} value={role.value}>
                                                    {role.label}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="py-4">
                                        <div className="flex max-w-md flex-wrap gap-2">
                                            {user.permissions.length ? user.permissions.map((permission) => (
                                                <span
                                                    key={permission}
                                                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                                                >
                                                    {permission}
                                                </span>
                                            )) : (
                                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                                                    Storefront only
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="py-4 text-slate-600">{user.orders_count}</td>
                                    <td className="py-4 text-slate-600">{user.created_at}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <Pagination links={users.links} />
            </section>
        </AdminLayout>
    );
}
