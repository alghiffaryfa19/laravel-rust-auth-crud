import { Form, Head, Link } from '@inertiajs/react';

import AuthLayout from '../../layouts/AuthLayout';

export default function Login() {
    return (
        <AuthLayout title="Welcome back" subtitle="Sign in to your account to continue">
            <Head title="Login" />

            <Form action="/login" method="post" className="flex flex-col gap-5">
                {({ errors, processing }) => (
                    <>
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
                                autoComplete="current-password"
                                required
                                placeholder="••••••••"
                                className="w-full rounded-lg border border-[#e3e3e0] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#1b1b18] dark:border-[#3E3E3A] dark:focus:border-[#EDEDEC]"
                            />
                            {errors.password && (
                                <p className="text-xs text-red-600 dark:text-red-400">{errors.password}</p>
                            )}
                        </div>

                        <label className="flex items-center gap-2 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                            <input
                                type="checkbox"
                                name="remember"
                                value="true"
                                className="h-4 w-4 rounded border-[#e3e3e0] accent-[#1b1b18] dark:border-[#3E3E3A]"
                            />
                            Remember me
                        </label>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full cursor-pointer rounded-lg bg-[#1b1b18] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black disabled:opacity-50 dark:bg-[#eeeeec] dark:text-[#1C1C1A] dark:hover:bg-white"
                        >
                            {processing ? 'Signing in...' : 'Sign in'}
                        </button>

                        <p className="text-center text-sm text-[#706f6c] dark:text-[#A1A09A]">
                            Don&apos;t have an account?{' '}
                            <Link
                                href="/register"
                                className="font-medium text-[#1b1b18] underline underline-offset-4 hover:opacity-80 dark:text-[#EDEDEC]"
                            >
                                Register
                            </Link>
                        </p>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
