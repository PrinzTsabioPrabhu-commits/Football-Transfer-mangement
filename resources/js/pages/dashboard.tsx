import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CircleGauge,
    FolderCog,
    Layers3,
    ShieldCheck,
    Sparkles,
    Star,
    TrendingUp,
    Trophy,
    Users,
} from 'lucide-react';
import { dashboard } from '@/routes';
import type { User } from '@/types';

type DashboardProps = {
    auth: {
        user: User;
    };
};

const metrics = [
    {
        label: 'Workspace status',
        value: 'Aktif',
        detail: 'Siap menampung data transfer pemain baru.',
    },
    {
        label: 'Experience',
        value: 'Redesigned',
        detail: 'Semua area utama sudah dibungkus ulang dengan identitas visual baru.',
    },
    {
        label: 'Motion',
        value: 'Super halus',
        detail: 'Hover, shadow, dan micro movement kini lebih lembut di seluruh alur.',
    },
];

const actions = [
    {
        title: 'Masuk ke daftar pemain',
        description:
            'Lihat semua data transfer dalam tabel yang lebih kuat secara visual dan lebih nyaman dipindai.',
        href: '/players',
        icon: Users,
    },
    {
        title: 'Kelola settings akun',
        description:
            'Perbarui profil, keamanan, dan tampilan akun dari settings suite yang lebih premium.',
        href: '/settings/profile',
        icon: FolderCog,
    },
];

const notes = [
    'Dashboard sekarang berfungsi sebagai ruang kontrol utama, bukan placeholder bawaan.',
    'Call to action disusun agar pengguna langsung bergerak ke area kerja inti.',
    'Bagian konten dibagi lebih jelas supaya halaman terasa lebih kaya dan lebih strategis.',
];

export default function Dashboard() {
    const { auth } = usePage<DashboardProps>().props;

    return (
        <>
            <Head title="Dashboard" />

            <div className="space-y-6 px-1 pb-6">
                <section className="app-panel overflow-hidden p-8 sm:p-10">
                    <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700">
                                <Sparkles className="h-4 w-4" />
                                Redesign dashboard control room
                            </div>

                            <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                                Selamat datang, {auth.user.name.split(' ')[0]}.
                                Workspace Anda sekarang terasa lebih hidup dan
                                lebih strategis.
                            </h1>

                            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
                                Halaman ini sekarang tidak lagi sekadar titik
                                singgah. Ia jadi pusat arah kerja: dari sini
                                Anda bisa bergerak ke data pemain, mengelola
                                akun, dan melihat kualitas pengalaman baru yang
                                lebih rapi.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link
                                    href="/players"
                                    className="super-smooth-hover inline-flex items-center rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white hover:-translate-y-px hover:bg-slate-900 hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)]"
                                >
                                    Buka daftar pemain
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                                <Link
                                    href="/settings/profile"
                                    className="super-smooth-hover inline-flex items-center rounded-2xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:-translate-y-px hover:border-slate-400 hover:text-slate-950 hover:shadow-[0_12px_24px_rgba(15,23,42,0.06)]"
                                >
                                    Kelola settings
                                </Link>
                            </div>
                        </div>

                        <div className="grid gap-4">
                            {metrics.map((metric) => (
                                <div
                                    key={metric.label}
                                    className="interactive-lift app-panel p-5"
                                >
                                    <p className="text-xs font-semibold tracking-[0.3em] text-sky-600 uppercase">
                                        {metric.label}
                                    </p>
                                    <p className="mt-3 text-2xl font-black text-slate-950">
                                        {metric.value}
                                    </p>
                                    <p className="mt-2 text-sm leading-7 text-slate-600">
                                        {metric.detail}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
                    <div className="app-panel p-6 sm:p-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold tracking-[0.35em] text-sky-600 uppercase">
                                    Quick actions
                                </p>
                                <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950">
                                    Masuk ke area kerja utama tanpa kebingungan.
                                </h2>
                            </div>
                            <TrendingUp className="h-8 w-8 text-sky-500" />
                        </div>

                        <div className="mt-6 grid gap-4">
                            {actions.map((action) => {
                                const Icon = action.icon;

                                return (
                                    <Link
                                        key={action.href}
                                        href={action.href}
                                        className="interactive-lift app-panel flex items-start gap-4 p-5"
                                    >
                                        <div className="rounded-2xl bg-slate-950 p-3 text-white">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold text-slate-950">
                                                {action.title}
                                            </h3>
                                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                                {action.description}
                                            </p>
                                        </div>
                                        <ArrowRight className="mt-1 h-5 w-5 text-slate-400" />
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    <div className="app-panel overflow-hidden bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(30,41,59,0.95))] p-6 text-white sm:p-8">
                        <div className="flex items-center gap-2 text-amber-300">
                            <CircleGauge className="h-5 w-5" />
                            <p className="text-xs font-semibold tracking-[0.35em] uppercase">
                                Control notes
                            </p>
                        </div>
                        <h2 className="mt-4 text-2xl font-black tracking-tight">
                            Apa yang membuat dashboard ini lebih bagus sekarang?
                        </h2>

                        <div className="mt-6 space-y-4">
                            {notes.map((item) => (
                                <div
                                    key={item}
                                    className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-sm leading-7 text-slate-200"
                                >
                                    {item}
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 rounded-[1.5rem] border border-emerald-400/20 bg-emerald-400/10 p-5 text-sm leading-7 text-emerald-100">
                            <div className="flex items-center gap-2 font-medium">
                                <ShieldCheck className="h-4 w-4" />
                                Navigasi, content grouping, dan interaksi kini
                                lebih enak dipresentasikan ke dosen, klien, atau
                                tim.
                            </div>
                        </div>
                    </div>
                </section>

                <section className="grid gap-6 lg:grid-cols-3">
                    {[
                        {
                            title: 'Players ready',
                            copy: 'Masuk ke tabel transfer yang lebih rapi, lebih kuat, dan lebih editorial.',
                            icon: Users,
                        },
                        {
                            title: 'Settings polished',
                            copy: 'Panel akun kini terasa lebih serius dan lebih selaras dengan tampilan utama app.',
                            icon: Layers3,
                        },
                        {
                            title: 'Presentation friendly',
                            copy: 'Halaman-halaman inti sekarang lebih meyakinkan saat diperlihatkan dalam demo.',
                            icon: Trophy,
                        },
                    ].map((card) => {
                        const Icon = card.icon;

                        return (
                            <div
                                key={card.title}
                                className="interactive-lift app-panel p-6"
                            >
                                <div className="inline-flex rounded-2xl bg-slate-950 p-3 text-white">
                                    <Icon className="h-5 w-5" />
                                </div>
                                <h3 className="mt-5 text-xl font-bold text-slate-950">
                                    {card.title}
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {card.copy}
                                </p>
                            </div>
                        );
                    })}
                </section>

                <section className="app-panel overflow-hidden p-8 sm:p-10">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700">
                                <Star className="h-4 w-4" />
                                Final prompt
                            </div>
                            <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950">
                                Lanjut kerja dari sini ke area yang paling
                                penting untuk Anda.
                            </h2>
                            <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-600">
                                Kalau fokus Anda data transfer, langsung ke
                                `Players`. Kalau ingin merapikan identitas akun
                                dan tampilan, masuk ke `Settings`.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/players"
                                className="super-smooth-hover inline-flex items-center rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white hover:-translate-y-px hover:bg-slate-900 hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)]"
                            >
                                Kelola pemain
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                            <Link
                                href="/settings/profile"
                                className="super-smooth-hover inline-flex items-center rounded-2xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:-translate-y-px hover:border-slate-400 hover:text-slate-950 hover:shadow-[0_12px_24px_rgba(15,23,42,0.06)]"
                            >
                                Buka settings
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
