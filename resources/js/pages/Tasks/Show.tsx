import { Form, Head, Link } from '@inertiajs/react';

import TaskStatusBadge from '../../components/TaskStatusBadge';
import AppLayout from '../../layouts/AppLayout';
import type { Task } from '../../types';

interface ShowProps {
    task: Task;
}

export default function Show({ task }: ShowProps) {
    return (
        <AppLayout>
            <Head title={task.title} />

            <div className="mx-auto max-w-2xl">
                <div className="mb-6">
                    <Link
                        href="/tasks"
                        className="text-sm font-medium text-[#706f6c] underline underline-offset-4 hover:text-[#1b1b18] dark:text-[#A1A09A] dark:hover:text-white"
                    >
                        ← Back to tasks
                    </Link>
                </div>

                <article className="rounded-xl bg-white p-6 shadow-[0px_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-[#1b1b18]/10 dark:bg-[#161615] dark:ring-[#fffaed]/15">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex flex-col gap-2">
                            <TaskStatusBadge status={task.status} />
                            <h1 className="text-2xl font-semibold tracking-tight">{task.title}</h1>
                        </div>

                        <div className="flex items-center gap-2">
                            <Link
                                href={`/tasks/${task.id}/edit`}
                                className="rounded-lg border border-[#e3e3e0] px-3.5 py-1.5 text-sm font-medium hover:bg-[#1b1b18]/5 dark:border-[#3E3E3A] dark:hover:bg-white/10"
                            >
                                Edit
                            </Link>
                            <Form action={`/tasks/${task.id}`} method="delete">
                                {({ processing }) => (
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="cursor-pointer rounded-lg border border-red-200 px-3.5 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-900/60 dark:text-red-400 dark:hover:bg-red-950/40"
                                    >
                                        Delete
                                    </button>
                                )}
                            </Form>
                        </div>
                    </div>

                    <div className="mt-6 border-t border-[#e3e3e0] pt-5 text-sm leading-relaxed text-[#1b1b18] dark:border-[#262624] dark:text-[#EDEDEC]">
                        {task.description ? (
                            <p className="whitespace-pre-wrap">{task.description}</p>
                        ) : (
                            <p className="italic text-[#706f6c] dark:text-[#A1A09A]">No description provided.</p>
                        )}
                    </div>
                </article>
            </div>
        </AppLayout>
    );
}
