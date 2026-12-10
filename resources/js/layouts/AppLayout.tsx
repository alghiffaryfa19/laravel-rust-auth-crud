import { Form, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import type { SharedProps } from '../types';

interface AppLayoutProps {
    children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
    const page = usePage<SharedProps>();
    const { name, auth } = page.props;
    const toast = page.flash?.toast;
    const currentUrl = page.url;

    return (
        <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <header className="border-b border-[#e3e3e0] bg-white dark:border-[#262624] dark:bg-[#161615]">
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
                    <div className="flex items-center gap-6">
                        <Link
                            href="/dashboard"
                            className="text-base font-semibold tracking-tight text-[#1b1b18] dark:text-[#EDEDEC]"
                        >
                            {name}
                        </Link>

                        <nav className="flex items-center gap-1 text-sm">
                            <Link
                                href="/dashboard"
                                className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                                    currentUrl === '/dashboard'
                                        ? 'bg-[#1b1b18]/5 text-[#1b1b18] dark:bg-white/10 dark:text-white'
                                        : 'text-[#706f6c] hover:text-[#1b1b18] dark:text-[#A1A09A] dark:hover:text-white'
                                }`}
                            >
                                Dashboard
                            </Link>
                            <Link
                                href="/tasks"
                                className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                                    currentUrl.startsWith('/tasks')
                                        ? 'bg-[#1b1b18]/5 text-[#1b1b18] dark:bg-white/10 dark:text-white'
                                        : 'text-[#706f6c] hover:text-[#1b1b18] dark:text-[#A1A09A] dark:hover:text-white'
                                }`}
                            >
                                Tasks
                            </Link>
                        </nav>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                        {auth.user && (
                            <span className="hidden text-[#706f6c] sm:inline dark:text-[#A1A09A]">
                                {auth.user.name}
                            </span>
                        )}
                        <Form action="/logout" method="post">
                            {({ processing }) => (
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="cursor-pointer rounded-md border border-[#e3e3e0] px-3 py-1.5 text-sm font-medium text-[#1b1b18] transition-colors hover:bg-[#1b1b18]/5 disabled:opacity-50 dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:bg-white/10"
                                >
                                    {processing ? 'Logging out...' : 'Logout'}
                                </button>
                            )}
                        </Form>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                {typeof toast === 'string' && (
                    <div
                        role="status"
                        className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-200"
                    >
                        {toast}
                    </div>
                )}

                {children}
            </main>
        </div>
    );
}
