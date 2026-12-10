export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

export type TaskStatus = 'pending' | 'in_progress' | 'completed';

export interface Task {
    id: number;
    user_id: number;
    title: string;
    description: string | null;
    status: TaskStatus;
    created_at: string;
    updated_at: string;
}

export interface SharedProps {
    name: string;
    auth: {
        user: User | null;
    };
    status: string | null;
    [key: string]: unknown;
}
