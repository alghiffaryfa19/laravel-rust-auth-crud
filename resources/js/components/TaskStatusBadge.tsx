import type { TaskStatus } from '../types';

const STATUS_META: Record<TaskStatus, { label: string; classes: string }> = {
    pending: {
        label: 'Pending',
        classes: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    },
    in_progress: {
        label: 'In Progress',
        classes: 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
    },
    completed: {
        label: 'Completed',
        classes: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
    },
};

export default function TaskStatusBadge({ status }: { status: TaskStatus }) {
    const meta = STATUS_META[status];

    return (
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${meta.classes}`}>
            {meta.label}
        </span>
    );
}
