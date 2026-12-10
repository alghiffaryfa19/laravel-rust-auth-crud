import { Form, Head, Link } from '@inertiajs/react';

import AuthLayout from '../../layouts/AuthLayout';

export default function Register() {
    return (
        <AuthLayout title="Create an account" subtitle="Get started in just a few seconds">
            <Head title="Register" />

            <Form action="/register" method="post" className="flex flex-col gap-5">
                {({ errors, processing }) => (
                    <>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="name" className="text-sm font-medium">
                                Name
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                required
                                placeholder="Your name"
                                className="w-full rounded-lg border border-[#e3e3e0] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#1b1b18] dark:border-[#3E3E3A] dark:focus:border-[#EDEDEC]"
                            />
                            {errors.name && <p className="text-xs text-red-600 dark:text-red-400">{errors.name}</p>}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="email" className="text-sm font-medium">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                placeholder="you@example.com"
                                className="w-full rounded-lg border border-[#e3e3e0] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#1b1b18] dark:border-[#3E3E3A] dark:focus:border-[#EDEDEC]"
                            />
                            {errors.email && <p className="text-xs text-red-600 dark:text-red-400">{errors.email}</p>}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="password" className="text-sm font-medium">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                required
                                placeholder="Minimum 8 characters"
                                className="w-full rounded-lg border border-[#e3e3e0] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#1b1b18] dark:border-[#3E3E3A] dark:focus:border-[#EDEDEC]"
                            />
                            {errors.password && (
                                <p className="text-xs text-red-600 dark:text-red-400">{errors.password}</p>
                            )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="password_confirmation" className="text-sm font-medium">
                                Confirm Password
                            </label>
                            <input
                                id="password_confirmation"
                                name="password_confirmation"
                                type="password"
                                autoComplete="new-password"
                                required
                                placeholder="Re-enter your password"
                                className="w-full rounded-lg border border-[#e3e3e0] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#1b1b18] dark:border-[#3E3E3A] dark:focus:border-[#EDEDEC]"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full cursor-pointer rounded-lg bg-[#1b1b18] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black disabled:opacity-50 dark:bg-[#eeeeec] dark:text-[#1C1C1A] dark:hover:bg-white"
                        >
                            {processing ? 'Creating account...' : 'Create account'}
                        </button>

                        <p className="text-center text-sm text-[#706f6c] dark:text-[#A1A09A]">
                            Already have an account?{' '}
                            <Link
                                href="/login"
                                className="font-medium text-[#1b1b18] underline underline-offset-4 hover:opacity-80 dark:text-[#EDEDEC]"
                            >
                                Sign in
                            </Link>
                        </p>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
