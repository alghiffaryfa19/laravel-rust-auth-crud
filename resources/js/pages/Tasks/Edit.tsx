import { Form, Head, Link } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';
import type { Task } from '../../types';

interface EditProps {
    task: Task;
}

export default function Edit({ task }: EditProps) {
    return (
        <AppLayout>
            <Head title={`Edit ${task.title}`} />

            <div className="mx-auto max-w-2xl">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Edit Task</h1>
                        <p className="mt-1 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                            Update the details of your task.
                        </p>
                    </div>
                    <Link
                        href="/tasks"
                        className="text-sm font-medium text-[#706f6c] underline underline-offset-4 hover:text-[#1b1b18] dark:text-[#A1A09A] dark:hover:text-white"
                    >
                        Back to tasks
                    </Link>
                </div>

                <div className="rounded-xl bg-white p-6 shadow-[0px_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-[#1b1b18]/10 dark:bg-[#161615] dark:ring-[#fffaed]/15">
                    <Form action={`/tasks/${task.id}`} method="put" className="flex flex-col gap-5">
                        {({ errors, processing }) => (
                            <>
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="title" className="text-sm font-medium">
                                        Title
                                    </label>
                                    <input
                                        id="title"
                                        name="title"
                                        type="text"
                                        required
                                        defaultValue={task.title}
                                        className="w-full rounded-lg border border-[#e3e3e0] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#1b1b18] dark:border-[#3E3E3A] dark:focus:border-[#EDEDEC]"
                                    />
                                    {errors.title && (
                                        <p className="text-xs text-red-600 dark:text-red-400">{errors.title}</p>
                                    )}
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="description" className="text-sm font-medium">
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        rows={4}
                                        defaultValue={task.description ?? ''}
                                        className="w-full rounded-lg border border-[#e3e3e0] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#1b1b18] dark:border-[#3E3E3A] dark:focus:border-[#EDEDEC]"
                                    />
                                    {errors.description && (
                                        <p className="text-xs text-red-600 dark:text-red-400">{errors.description}</p>
                                    )}
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="status" className="text-sm font-medium">
                                        Status
                                    </label>
                                    <select
                                        id="status"
                                        name="status"
                                        defaultValue={task.status}
                                        className="w-full rounded-lg border border-[#e3e3e0] bg-white px-3.5 py-2 text-sm outline-none focus:border-[#1b1b18] dark:border-[#3E3E3A] dark:bg-[#161615] dark:focus:border-[#EDEDEC]"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="in_progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                    {errors.status && (
                                        <p className="text-xs text-red-600 dark:text-red-400">{errors.status}</p>
                                    )}
                                </div>

                                <div className="flex items-center justify-end gap-3 pt-2">
                                    <Link
                                        href="/tasks"
                                        className="rounded-lg border border-[#e3e3e0] px-4 py-2 text-sm font-medium text-[#1b1b18] hover:bg-[#1b1b18]/5 dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:bg-white/10"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="cursor-pointer rounded-lg bg-[#1b1b18] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black disabled:opacity-50 dark:bg-[#eeeeec] dark:text-[#1C1C1A] dark:hover:bg-white"
                                    >
                                        {processing ? 'Updating...' : 'Save Changes'}
                                    </button>
                                </div>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </AppLayout>
    );
}
