import { Link } from '@inertiajs/react';
import { ChevronRight, ShieldCheck, Sparkles } from 'lucide-react';
import { home } from '@/routes';

export default function AuthLayout({
    title = '',
    description = '',
    children,
}: {
    title?: string;
    description?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl items-center gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                <section className="glass-surface relative hidden overflow-hidden rounded-[2.25rem] bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(30,41,59,0.96))] p-10 text-white lg:block">
                    <div className="absolute inset-x-0 top-0 h-52 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.28),transparent_52%)]" />
                    <div className="relative flex h-full flex-col">
                        <Link
                            href={home()}
                            className="inline-flex items-center gap-3 text-white/90"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-xs tracking-[0.35em] text-sky-200 uppercase">
                                    Football Access
                                </p>
                                <p className="mt-1 text-lg font-semibold">
                                    Secure Control Panel
                                </p>
                            </div>
                        </Link>

                        <div className="mt-14">
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-sky-100">
                                <Sparkles className="h-4 w-4" />
                                Redesigned auth experience
                            </div>

                            <h1 className="mt-6 text-5xl leading-tight font-black tracking-tight">
                                Masuk ke workspace yang terasa lebih rapi,
                                ringan, dan intentional.
                            </h1>

                            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                                Semua halaman autentikasi kini memakai shell
                                baru yang lebih premium, dengan motion halus dan
                                struktur yang tidak lagi bergantung pada
                                tampilan starter bawaan.
                            </p>
                        </div>

                        <div className="mt-10 space-y-4">
                            {[
                                'Transisi hover yang lembut pada semua tombol dan link',
                                'Panel auth dengan layout custom, bukan template Laravel default',
                                'Visual konsisten dengan welcome, dashboard, dan halaman players',
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-200"
                                >
                                    <span>{item}</span>
                                    <ChevronRight className="h-4 w-4 text-sky-200" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="app-panel mx-auto w-full max-w-xl p-8 sm:p-10">
                    <div className="mb-8">
                        <p className="text-xs font-semibold tracking-[0.35em] text-sky-600 uppercase">
                            Authentication
                        </p>
                        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                            {title}
                        </h1>
                        <p className="mt-3 text-sm leading-7 text-slate-600">
                            {description}
                        </p>
                    </div>

                    <div className="space-y-6">{children}</div>
                </section>
            </div>
        </div>
    );
}
