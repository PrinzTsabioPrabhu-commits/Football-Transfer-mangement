import { Form, Head, Link } from '@inertiajs/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { home } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Login" />

            <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-5xl flex-col justify-center">
                    <div className="mx-auto w-full max-w-2xl text-center">
                        <Link
                            href={home()}
                            className="super-smooth-hover inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/80 px-5 py-3 text-slate-900 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur hover:-translate-y-px hover:border-white hover:bg-white/88 hover:shadow-[0_20px_46px_rgba(15,23,42,0.10)]"
                        >
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
                                <ShieldCheck className="h-4 w-4" />
                            </div>
                            <div className="text-left">
                                <p className="text-[11px] font-semibold tracking-[0.35em] text-sky-600 uppercase">
                                    Transfer Access
                                </p>
                                <p className="mt-1 text-sm font-semibold text-slate-950">
                                    Football Workspace
                                </p>
                            </div>
                        </Link>

                        <div className="mt-10">
                            <p className="text-xs font-semibold tracking-[0.35em] text-sky-600 uppercase">
                                Secure Login
                            </p>
                            <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                                Masuk ke workspace pemain.
                            </h1>
                            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-slate-600 sm:text-base">
                                Tampilan ini saya sederhanakan supaya lebih
                                rapi, lebih fokus ke form, dan lebih nyaman
                                dipakai di layar kecil maupun besar.
                            </p>
                        </div>
                    </div>

                    <div className="mx-auto mt-10 w-full max-w-md">
                        <section className="app-panel super-smooth-hover p-7 hover:border-white hover:bg-white/84 hover:shadow-[0_22px_50px_rgba(15,23,42,0.09)] sm:p-8">
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                                    Masuk
                                </h2>
                                <p className="mt-2 text-sm leading-7 text-slate-600">
                                    Gunakan akun yang sudah terdaftar untuk
                                    melanjutkan ke dashboard.
                                </p>
                            </div>

                            <Form
                                {...store.form()}
                                resetOnSuccess={['password']}
                                className="space-y-5"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        {status && (
                                            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                                                {status}
                                            </div>
                                        )}

                                        <div className="space-y-2">
                                            <label
                                                htmlFor="email"
                                                className="block text-sm font-semibold text-slate-900"
                                            >
                                                Email
                                            </label>
                                            <input
                                                id="email"
                                                type="email"
                                                name="email"
                                                required
                                                autoFocus
                                                autoComplete="email"
                                                placeholder="nama@example.com"
                                                className="soft-ring block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-slate-900 placeholder-slate-400"
                                            />
                                            {errors.email && (
                                                <p className="text-sm text-red-600">
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between gap-3">
                                                <label
                                                    htmlFor="password"
                                                    className="block text-sm font-semibold text-slate-900"
                                                >
                                                    Password
                                                </label>
                                                {canResetPassword && (
                                                    <Link
                                                        href={request()}
                                                        className="super-smooth-hover text-sm font-medium text-sky-700 decoration-sky-300/60 underline-offset-4 hover:text-sky-900 hover:underline hover:decoration-sky-500/90"
                                                    >
                                                        Lupa password?
                                                    </Link>
                                                )}
                                            </div>

                                            <input
                                                id="password"
                                                type="password"
                                                name="password"
                                                required
                                                autoComplete="current-password"
                                                placeholder="Masukkan password"
                                                className="soft-ring block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-slate-900 placeholder-slate-400"
                                            />
                                            {errors.password && (
                                                <p className="text-sm text-red-600">
                                                    {errors.password}
                                                </p>
                                            )}
                                        </div>

                                        <label
                                            htmlFor="remember"
                                            className="super-smooth-hover flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 hover:border-slate-300/90 hover:bg-slate-100/70 hover:shadow-[0_10px_24px_rgba(15,23,42,0.04)]"
                                        >
                                            <input
                                                id="remember"
                                                type="checkbox"
                                                name="remember"
                                                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                                            />
                                            Ingat saya di perangkat ini
                                        </label>

                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="super-smooth-hover inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(15,23,42,0.10)] hover:-translate-y-px hover:bg-slate-900 hover:shadow-[0_18px_34px_rgba(15,23,42,0.14)] disabled:transform-none disabled:opacity-50"
                                        >
                                            {processing
                                                ? 'Masuk...'
                                                : 'Masuk ke dashboard'}
                                            {!processing && (
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            )}
                                        </button>
                                    </>
                                )}
                            </Form>
                        </section>
                    </div>
                </div>
            </div>
        </>
    );
}

Login.layout = null;
