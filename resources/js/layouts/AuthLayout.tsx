import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import type { SharedProps } from '../types';

interface AuthLayoutProps {
    title: string;
    subtitle: string;
    children: ReactNode;
}

export default function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
    const { name } = usePage<SharedProps>().props;

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDFDFC] px-6 py-12 text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <div className="w-full max-w-md">
                <div className="mb-8 text-center">
                    <Link
                        href="/"
                        className="inline-block text-lg font-semibold tracking-tight text-[#1b1b18] hover:opacity-80 dark:text-[#EDEDEC]"
                    >
                        {name}
                    </Link>
                    <h1 className="mt-4 text-2xl font-semibold tracking-tight">{title}</h1>
                    <p className="mt-1.5 text-sm text-[#706f6c] dark:text-[#A1A09A]">{subtitle}</p>
                </div>

                <div className="rounded-xl bg-white p-6 shadow-[0px_1px_2px_rgba(0,0,0,0.04),0px_12px_32px_-12px_rgba(0,0,0,0.1)] ring-1 ring-[#1b1b18]/10 sm:p-8 dark:bg-[#161615] dark:shadow-none dark:ring-[#fffaed]/15">
                    {children}
                </div>
            </div>
        </div>
    );
}
