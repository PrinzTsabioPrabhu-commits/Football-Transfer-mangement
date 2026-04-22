import { Form, Link, usePage } from '@inertiajs/react';
import {
    BarChart3,
    ChevronRight,
    LayoutDashboard,
    LogOut,
    Settings,
    Users,
} from 'lucide-react';
import { home, logout } from '@/routes';
import type { User } from '@/types';
import type { BreadcrumbItem } from '@/types/navigation';

type AppPageProps = {
    auth: {
        user: User;
    };
};

const navigationItems = [
    {
        label: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
        match: '/dashboard',
    },
    { label: 'Players', href: '/players', icon: Users, match: '/players' },
    {
        label: 'Settings',
        href: '/settings/profile',
        icon: Settings,
        match: '/settings',
    },
];

export default function AppLayout({
    breadcrumbs = [],
    children,
}: {
    breadcrumbs?: BreadcrumbItem[];
    children: React.ReactNode;
}) {
    const page = usePage<AppPageProps>();
    const pathname = page.url;
    const currentTitle = breadcrumbs.at(-1)?.title ?? 'Workspace';

    return (
        <div className="min-h-screen px-4 py-4 sm:px-6 lg:px-8">
            <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-[1600px] gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
                <aside className="glass-surface relative overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(30,41,59,0.94))] p-6 text-white">
                    <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.25),transparent_55%)]" />
                    <div className="relative flex h-full flex-col">
                        <Link
                            href={home()}
                            className="group super-smooth-hover flex items-center gap-4"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-amber-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                                <BarChart3 className="h-7 w-7 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
                            </div>
                            <div>
                                <p className="text-xs tracking-[0.35em] text-sky-200/90 uppercase">
                                    Transfer Lab
                                </p>
                                <h1 className="mt-1 text-lg font-semibold">
                                    Football Workspace
                                </h1>
                            </div>
                        </Link>

                        <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/8 p-4 backdrop-blur">
                            <p className="text-xs tracking-[0.3em] text-slate-300 uppercase">
                                Signed in as
                            </p>
                            <p className="mt-3 text-lg font-semibold text-white">
                                {page.props.auth.user.name}
                            </p>
                            <p className="mt-1 text-sm text-slate-300">
                                {page.props.auth.user.email}
                            </p>
                        </div>

                        <nav className="mt-8 space-y-2">
                            {navigationItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = pathname.startsWith(
                                    item.match,
                                );

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`group flex items-center justify-between rounded-2xl px-4 py-3.5 ${
                                            isActive
                                                ? 'bg-white text-slate-950 shadow-[0_12px_40px_rgba(255,255,255,0.16)]'
                                                : 'super-smooth-hover bg-white/5 text-slate-200 hover:-translate-y-px hover:bg-white/10 hover:text-white hover:shadow-[0_14px_28px_rgba(15,23,42,0.10)]'
                                        }`}
                                    >
                                        <span className="flex items-center gap-3">
                                            <Icon
                                                className={`h-5 w-5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? '' : 'group-hover:scale-[1.04]'}`}
                                            />
                                            <span className="font-medium">
                                                {item.label}
                                            </span>
                                        </span>
                                        <ChevronRight
                                            className={`h-4 w-4 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? 'translate-x-0' : 'group-hover:translate-x-0.5'}`}
                                        />
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="mt-8 rounded-[1.5rem] border border-amber-300/20 bg-amber-300/10 p-4 text-sm leading-7 text-amber-100">
                            Gunakan sidebar ini untuk berpindah cepat antar area
                            utama tanpa tampilan starter kit bawaan.
                        </div>

                        <div className="mt-auto pt-6">
                            <Form {...logout.form()}>
                                {({ processing }) => (
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="super-smooth-hover flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white hover:-translate-y-px hover:bg-white/10 hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)] disabled:opacity-50"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        {processing ? 'Keluar...' : 'Keluar'}
                                    </button>
                                )}
                            </Form>
                        </div>
                    </div>
                </aside>

                <div className="flex min-h-0 flex-col gap-4">
                    <header className="glass-surface rounded-[2rem] px-6 py-5">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                            <div>
                                <p className="text-xs font-semibold tracking-[0.35em] text-sky-600 uppercase">
                                    Control Room
                                </p>
                                <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
                                    {currentTitle}
                                </h2>
                                <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
                                    Interface baru dengan motion yang lebih
                                    halus, layout lebih fokus, dan pengalaman
                                    yang terasa lebih custom.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 text-sm">
                                {breadcrumbs.length > 0 ? (
                                    breadcrumbs.map((crumb, index) => (
                                        <div
                                            key={`${String(crumb.href)}-${index}`}
                                            className="flex items-center gap-3 rounded-full bg-slate-100 px-4 py-2 text-slate-600"
                                        >
                                            <span>{crumb.title}</span>
                                            {index < breadcrumbs.length - 1 && (
                                                <ChevronRight className="h-4 w-4 text-slate-400" />
                                            )}
                                        </div>
                                    ))
                                ) : (
                                    <div className="rounded-full bg-slate-100 px-4 py-2 text-slate-600">
                                        Workspace aktif
                                    </div>
                                )}
                            </div>
                        </div>
                    </header>

                    <main className="min-h-0 flex-1 overflow-y-auto rounded-[2rem]">
                        <div className="space-y-6">{children}</div>
                    </main>
                </div>
            </div>
        </div>
    );
}
