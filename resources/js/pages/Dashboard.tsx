import { Head, Link, usePage } from '@inertiajs/react';

import TaskStatusBadge from '../components/TaskStatusBadge';
import AppLayout from '../layouts/AppLayout';
import type { SharedProps, Task } from '../types';

interface DashboardStats {
    total: number;
    pending: number;
    in_progress: number;
    completed: number;
}

interface DashboardProps {
    stats: DashboardStats;
    recentTasks: Task[];
}

export default function Dashboard({ stats, recentTasks }: DashboardProps) {
    const { auth } = usePage<SharedProps>().props;

    return (
        <AppLayout>
            <Head title="Dashboard" />

            <div className="flex flex-col gap-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Welcome back{auth.user ? `, ${auth.user.name}` : ''}
                        </h1>
                        <p className="mt-1 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                            Here is an overview of your tasks.
                        </p>
                    </div>

                    <Link
                        href="/tasks/create"
                        className="inline-flex items-center justify-center rounded-lg bg-[#1b1b18] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black dark:bg-[#eeeeec] dark:text-[#1C1C1A] dark:hover:bg-white"
                    >
                        + New Task
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    <StatCard label="Total Tasks" value={stats.total} />
                    <StatCard label="Pending" value={stats.pending} />
                    <StatCard label="In Progress" value={stats.in_progress} />
                    <StatCard label="Completed" value={stats.completed} />
                </div>

                <section className="rounded-xl bg-white p-6 shadow-[0px_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-[#1b1b18]/10 dark:bg-[#161615] dark:ring-[#fffaed]/15">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-base font-semibold">Recent Tasks</h2>
                        <Link
                            href="/tasks"
                            className="text-sm font-medium text-[#706f6c] underline underline-offset-4 hover:text-[#1b1b18] dark:text-[#A1A09A] dark:hover:text-white"
                        >
                            View all
                        </Link>
                    </div>

                    {recentTasks.length === 0 ? (
                        <div className="py-8 text-center text-sm text-[#706f6c] dark:text-[#A1A09A]">
                            No tasks yet.{' '}
                            <Link
                                href="/tasks/create"
                                className="font-medium text-[#1b1b18] underline underline-offset-4 dark:text-[#EDEDEC]"
                            >
                                Create your first task
                            </Link>
                            .
                        </div>
                    ) : (
                        <ul className="divide-y divide-[#e3e3e0] dark:divide-[#262624]">
                            {recentTasks.map((task) => (
                                <li key={task.id} className="flex items-center justify-between gap-4 py-3.5">
                                    <div className="min-w-0">
                                        <Link
                                            href={`/tasks/${task.id}`}
                                            className="block truncate font-medium hover:underline"
                                        >
                                            {task.title}
                                        </Link>
                                        {task.description && (
                                            <p className="mt-0.5 truncate text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                                {task.description}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex shrink-0 items-center gap-3">
                                        <TaskStatusBadge status={task.status} />
                                        <Link
                                            href={`/tasks/${task.id}/edit`}
                                            className="text-xs font-medium text-[#706f6c] hover:text-[#1b1b18] dark:text-[#A1A09A] dark:hover:text-white"
                                        >
                                            Edit
                                        </Link>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </AppLayout>
    );
}

function StatCard({ label, value }: { label: string; value: number }) {
    return (
        <div className="rounded-xl bg-white p-5 shadow-[0px_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-[#1b1b18]/10 dark:bg-[#161615] dark:ring-[#fffaed]/15">
            <p className="text-xs font-medium text-[#706f6c] dark:text-[#A1A09A]">{label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
        </div>
    );
}
