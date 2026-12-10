import { Form, Head, Link } from '@inertiajs/react';

import TaskStatusBadge from '../../components/TaskStatusBadge';
import AppLayout from '../../layouts/AppLayout';
import type { Task, TaskStatus } from '../../types';

interface IndexProps {
    tasks: Task[];
    activeStatus: TaskStatus | null;
}

const FILTER_OPTIONS: { label: string; value: TaskStatus | null; href: string }[] = [
    { label: 'All', value: null, href: '/tasks' },
    { label: 'Pending', value: 'pending', href: '/tasks?status=pending' },
    { label: 'In Progress', value: 'in_progress', href: '/tasks?status=in_progress' },
    { label: 'Completed', value: 'completed', href: '/tasks?status=completed' },
];

export default function Index({ tasks, activeStatus }: IndexProps) {
    return (
        <AppLayout>
            <Head title="Tasks" />

            <div className="flex flex-col gap-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
                        <p className="mt-1 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                            Create, update, and organize your tasks.
                        </p>
                    </div>

                    <Link
                        href="/tasks/create"
                        className="inline-flex items-center justify-center rounded-lg bg-[#1b1b18] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black dark:bg-[#eeeeec] dark:text-[#1C1C1A] dark:hover:bg-white"
                    >
                        + New Task
                    </Link>
                </div>

                <div className="flex flex-wrap gap-2">
                    {FILTER_OPTIONS.map((option) => {
                        const active = activeStatus === option.value;
                        return (
                            <Link
                                key={option.label}
                                href={option.href}
                                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                                    active
                                        ? 'bg-[#1b1b18] text-white dark:bg-[#eeeeec] dark:text-[#1C1C1A]'
                                        : 'bg-white text-[#706f6c] ring-1 ring-[#1b1b18]/10 hover:text-[#1b1b18] dark:bg-[#161615] dark:text-[#A1A09A] dark:ring-[#fffaed]/15 dark:hover:text-white'
                                }`}
                            >
                                {option.label}
                            </Link>
                        );
                    })}
                </div>

                <div className="overflow-hidden rounded-xl bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-[#1b1b18]/10 dark:bg-[#161615] dark:ring-[#fffaed]/15">
                    {tasks.length === 0 ? (
                        <div className="p-10 text-center text-sm text-[#706f6c] dark:text-[#A1A09A]">
                            No tasks found.{' '}
                            <Link
                                href="/tasks/create"
                                className="font-medium text-[#1b1b18] underline underline-offset-4 dark:text-[#EDEDEC]"
                            >
                                Create one now
                            </Link>
                            .
                        </div>
                    ) : (
                        <ul className="divide-y divide-[#e3e3e0] dark:divide-[#262624]">
                            {tasks.map((task) => (
                                <li
                                    key={task.id}
                                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                                >
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-3">
                                            <Link
                                                href={`/tasks/${task.id}`}
                                                className="truncate font-medium hover:underline"
                                            >
                                                {task.title}
                                            </Link>
                                            <TaskStatusBadge status={task.status} />
                                        </div>
                                        {task.description && (
                                            <p className="mt-1 line-clamp-2 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                                {task.description}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex shrink-0 items-center gap-3 text-sm">
                                        <Link
                                            href={`/tasks/${task.id}`}
                                            className="rounded-md px-2.5 py-1 text-[#706f6c] hover:bg-[#1b1b18]/5 hover:text-[#1b1b18] dark:text-[#A1A09A] dark:hover:bg-white/10 dark:hover:text-white"
                                        >
                                            View
                                        </Link>
                                        <Link
                                            href={`/tasks/${task.id}/edit`}
                                            className="rounded-md px-2.5 py-1 text-[#706f6c] hover:bg-[#1b1b18]/5 hover:text-[#1b1b18] dark:text-[#A1A09A] dark:hover:bg-white/10 dark:hover:text-white"
                                        >
                                            Edit
                                        </Link>
                                        <Form action={`/tasks/${task.id}`} method="delete">
                                            {({ processing }) => (
                                                <button
                                                    type="submit"
                                                    disabled={processing}
                                                    className="cursor-pointer rounded-md px-2.5 py-1 text-red-600 hover:bg-red-50 disabled:opacity-50 dark:text-red-400 dark:hover:bg-red-950/40"
                                                >
                                                    Delete
                                                </button>
                                            )}
                                        </Form>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
