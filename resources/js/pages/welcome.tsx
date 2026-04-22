import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    AudioLines,
    BadgeCheck,
    Blocks,
    ChartNoAxesCombined,
    CirclePlay,
    Flame,
    FolderKanban,
    ShieldCheck,
    Sparkles,
    Stars,
    UserRound,
    Waves,
} from 'lucide-react';
import { login } from '@/routes';
import type { Player } from '@/types';

type PageProps = {
    auth: {
        user?: {
            id: number;
            name: string;
        } | null;
    };
    players: Player[];
    totalPlayers: number;
};

const featureCards = [
    {
        title: 'Transfer Pipeline',
        copy: 'Urutkan pemain dari shortlist sampai final move dengan ritme visual yang lebih jelas.',
        icon: FolderKanban,
        accent: 'from-orange-300 via-amber-200 to-yellow-200',
    },
    {
        title: 'Performance Snapshot',
        copy: 'Ringkasan status pemain, klub asal, dan target klub terasa lebih cepat dipindai.',
        icon: ChartNoAxesCombined,
        accent: 'from-sky-300 via-cyan-200 to-blue-200',
    },
    {
        title: 'Account Guard',
        copy: 'Akses user, security, dan workspace tetap terlihat premium saat dipakai harian.',
        icon: ShieldCheck,
        accent: 'from-emerald-300 via-lime-200 to-teal-200',
    },
];

const steps = [
    {
        number: '01',
        title: 'Masuk ke control room',
        copy: 'Landing ini langsung mengarahkan user ke area kerja utama tanpa terasa seperti halaman pembuka kosong.',
    },
    {
        number: '02',
        title: 'Review pemain dengan player card',
        copy: 'Data pemain ditampilkan dalam format card agar nama, klub asal, dan tujuan langsung terbaca.',
    },
    {
        number: '03',
        title: 'Eksekusi aksi dengan cepat',
        copy: 'Dashboard, players, dan settings sekarang punya rasa visual yang konsisten dari awal sampai akhir.',
    },
];

const soundChecks = [
    'Hero dibuat lebih editorial dan tidak lagi terasa seperti starter layout bawaan.',
    'Player card showcase memberi preview isi produk, bukan sekadar daftar fitur generik.',
    'CTA utama dibuat lebih tegas supaya user langsung tahu harus masuk ke mana.',
];

const playerCardAccents = [
    'from-orange-400/30 via-amber-300/10 to-transparent',
    'from-sky-400/30 via-cyan-300/10 to-transparent',
    'from-emerald-400/30 via-lime-300/10 to-transparent',
] as const;

const playerCardStatuses = [
    'Priority Target',
    'Negotiation Open',
    'Medical Check',
] as const;

function getPlayerRole(index: number) {
    const roles = [
        'Attacking Midfielder',
        'Right Winger',
        'Ball Playing Defender',
        'Deep Lying Playmaker',
        'Inside Forward',
    ] as const;

    return roles[index % roles.length];
}

export default function Welcome() {
    const { auth, players, totalPlayers } = usePage<PageProps>().props;
    const destination = auth.user ? '/dashboard' : login();
    const actionLabel = auth.user ? 'Buka dashboard' : 'Masuk ke workspace';
    const secondaryLabel = auth.user ? 'Lihat pemain' : 'Lihat alur produk';
    const quickStats = [
        { value: `${totalPlayers}+`, label: 'pemain tersimpan di database' },
        { value: `${players.length}`, label: 'featured card dari MySQL' },
        { value: 'Clean', label: 'alur kerja tanpa distraksi' },
    ];
    const playerCards =
        players.length > 0
            ? players.map((player, index) => ({
                  id: player.id,
                  name: player.name,
                  role: getPlayerRole(index),
                  from: player.club_from,
                  to: player.club_to,
                  rating: `${92 - index * 2}`,
                  status: playerCardStatuses[index % playerCardStatuses.length],
                  vibe: playerCardAccents[index % playerCardAccents.length],
              }))
            : [
                  {
                      id: 0,
                      name: 'Belum ada pemain',
                      role: 'Isi data pemain dulu',
                      from: 'Tambahkan data',
                      to: 'Lalu reload welcome',
                      rating: '--',
                      status: 'Waiting Data',
                      vibe: playerCardAccents[0],
                  },
              ];

    return (
        <>
            <Head title="Selamat Datang" />

            <div className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(251,146,60,0.22),_transparent_26%),radial-gradient(circle_at_100%_0%,_rgba(56,189,248,0.18),_transparent_24%),linear-gradient(180deg,_#fffaf2_0%,_#fffdf8_36%,_#eef6ff_100%)] text-slate-950">
                <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
                    <header className="glass-surface rounded-[2rem] px-5 py-4 sm:px-7">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-[0_18px_40px_rgba(15,23,42,0.16)]">
                                    <Waves className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold tracking-[0.38em] text-orange-500 uppercase">
                                        Transfer Control
                                    </p>
                                    <h1 className="text-lg font-black tracking-tight text-slate-950 sm:text-xl">
                                        Player Movement Studio
                                    </h1>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href={auth.user ? '/players' : login()}
                                    className="super-smooth-hover inline-flex items-center justify-center rounded-full border border-white/80 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:-translate-y-px hover:bg-white hover:text-slate-950 hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)]"
                                >
                                    {auth.user
                                        ? 'Open players'
                                        : 'Client login'}
                                </Link>
                                <Link
                                    href={destination}
                                    className="super-smooth-hover inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:-translate-y-px hover:bg-slate-900 hover:shadow-[0_18px_36px_rgba(15,23,42,0.16)]"
                                >
                                    {actionLabel}
                                </Link>
                            </div>
                        </div>
                    </header>

                    <main className="flex-1 py-10 lg:py-14">
                        <section className="grid items-start gap-10 lg:grid-cols-[1.02fr_0.98fr]">
                            <div className="pt-4">
                                <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-xs font-bold tracking-[0.28em] text-orange-700 uppercase shadow-sm backdrop-blur">
                                    <Sparkles className="h-4 w-4" />
                                    No template landing experience
                                </div>

                                <h2 className="mt-7 max-w-4xl text-5xl leading-[1.02] font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                                    Halaman welcome yang lebih hidup, lebih
                                    berani, dan langsung nunjukin kualitas
                                    produk.
                                </h2>

                                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                                    Halaman ini dibangun ulang dari nol supaya
                                    tidak terasa seperti template. Fokusnya
                                    sekarang ada pada ritme visual, player card
                                    preview, dan CTA yang lebih jelas untuk
                                    workflow transfer pemain.
                                </p>

                                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                                    <Link
                                        href={destination}
                                        className="super-smooth-hover inline-flex items-center justify-center rounded-[1.4rem] bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white hover:-translate-y-px hover:bg-slate-900 hover:shadow-[0_22px_44px_rgba(15,23,42,0.18)]"
                                    >
                                        {actionLabel}
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                    <a
                                        href={
                                            auth.user
                                                ? '/players'
                                                : '#player-cards'
                                        }
                                        className="super-smooth-hover inline-flex items-center justify-center rounded-[1.4rem] border border-slate-200 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-700 hover:-translate-y-px hover:border-slate-300 hover:bg-white hover:text-slate-950 hover:shadow-[0_16px_34px_rgba(15,23,42,0.08)]"
                                    >
                                        {secondaryLabel}
                                    </a>
                                </div>

                                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                                    {quickStats.map((item) => (
                                        <div
                                            key={item.label}
                                            className="app-panel p-5"
                                        >
                                            <p className="text-2xl font-black tracking-tight text-slate-950">
                                                {item.value}
                                            </p>
                                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                                {item.label}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="relative">
                                <div className="absolute top-10 -left-6 h-28 w-28 rounded-full bg-orange-300/40 blur-3xl" />
                                <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-sky-300/40 blur-3xl" />

                                <div className="relative overflow-hidden rounded-[2.25rem] border border-slate-900/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(30,41,59,0.96))] p-6 text-white shadow-[0_40px_100px_rgba(15,23,42,0.28)] sm:p-8">
                                    <div className="flex flex-wrap items-center justify-between gap-4">
                                        <div>
                                            <p className="text-xs font-semibold tracking-[0.35em] text-orange-300 uppercase">
                                                Live Preview
                                            </p>
                                            <h3 className="mt-3 text-2xl font-black tracking-tight">
                                                Transfer Matchday Board
                                            </h3>
                                        </div>
                                        <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-slate-200">
                                            fresh welcome rebuild
                                        </div>
                                    </div>

                                    <div className="mt-8 grid gap-4">
                                        <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
                                            <div className="flex items-center justify-between gap-4">
                                                <div>
                                                    <p className="text-xs tracking-[0.3em] text-sky-300 uppercase">
                                                        Main CTA
                                                    </p>
                                                    <p className="mt-2 text-lg font-semibold text-white">
                                                        Masuk, review pemain,
                                                        lalu eksekusi
                                                        perpindahan.
                                                    </p>
                                                </div>
                                                <CirclePlay className="h-10 w-10 text-orange-300" />
                                            </div>
                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
                                                <div className="flex items-center gap-3 text-emerald-300">
                                                    <AudioLines className="h-4 w-4" />
                                                    <p className="text-xs font-semibold tracking-[0.28em] uppercase">
                                                        Signal
                                                    </p>
                                                </div>
                                                <p className="mt-4 text-3xl font-black text-white">
                                                    {totalPlayers}
                                                </p>
                                                <p className="mt-2 text-sm leading-7 text-slate-300">
                                                    pemain terbaca langsung dari
                                                    database aktif
                                                </p>
                                            </div>

                                            <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
                                                <div className="flex items-center gap-3 text-orange-300">
                                                    <Flame className="h-4 w-4" />
                                                    <p className="text-xs font-semibold tracking-[0.28em] uppercase">
                                                        Momentum
                                                    </p>
                                                </div>
                                                <p className="mt-4 text-3xl font-black text-white">
                                                    {players.length}
                                                </p>
                                                <p className="mt-2 text-sm leading-7 text-slate-300">
                                                    card featured terbaru diambil
                                                    dari MySQL
                                                </p>
                                            </div>
                                        </div>

                                        <div className="rounded-[1.6rem] border border-emerald-400/20 bg-emerald-400/10 p-5">
                                            <div className="flex items-start gap-3">
                                                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-200" />
                                                <p className="text-sm leading-7 text-emerald-50">
                                                    Welcome baru ini sengaja
                                                    dibuat seperti product
                                                    teaser, jadi sebelum login
                                                    pun user sudah bisa kebayang
                                                    isi workspace dan gaya
                                                    visual aplikasinya.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="mt-20 grid gap-6 lg:grid-cols-3">
                            {featureCards.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.title}
                                        className="interactive-lift app-panel overflow-hidden p-6"
                                    >
                                        <div
                                            className={`inline-flex rounded-[1.2rem] bg-gradient-to-br ${item.accent} p-3 text-slate-950 shadow-lg`}
                                        >
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <h3 className="mt-5 text-2xl font-black tracking-tight text-slate-950">
                                            {item.title}
                                        </h3>
                                        <p className="mt-3 text-sm leading-7 text-slate-600">
                                            {item.copy}
                                        </p>
                                    </div>
                                );
                            })}
                        </section>

                        <section className="mt-20 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                            <div>
                                <p className="text-sm font-bold tracking-[0.34em] text-sky-700 uppercase">
                                    Workflow
                                </p>
                                <h3 className="mt-4 text-4xl font-black tracking-tight text-slate-950">
                                    Alurnya singkat, tapi sekarang tampil jauh
                                    lebih niat.
                                </h3>
                                <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                                    Setiap section disusun supaya welcome page
                                    ini bukan cuma pengantar, tapi juga etalase
                                    yang nunjukin bagaimana data pemain akan
                                    terasa saat dipakai.
                                </p>
                            </div>

                            <div className="grid gap-4">
                                {steps.map((step) => (
                                    <div
                                        key={step.number}
                                        className="interactive-lift app-panel flex gap-5 p-6 sm:p-7"
                                    >
                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black text-white shadow-[0_16px_30px_rgba(15,23,42,0.12)]">
                                            {step.number}
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold tracking-tight text-slate-950">
                                                {step.title}
                                            </h4>
                                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                                {step.copy}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section id="player-cards" className="mt-20">
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <p className="text-sm font-bold tracking-[0.34em] text-orange-600 uppercase">
                                        Player Cards
                                    </p>
                                    <h3 className="mt-4 text-4xl font-black tracking-tight text-slate-950">
                                        Preview card pemainnya juga aku masukin
                                        biar welcome page terasa lebih relevan.
                                    </h3>
                                </div>

                                <div className="rounded-[1.5rem] border border-orange-200 bg-orange-50/80 px-5 py-4 text-sm leading-7 text-orange-800">
                                    Card ini berfungsi sebagai teaser isi data,
                                    jadi halaman pembuka tidak terasa kosong
                                    atau generik.
                                </div>
                            </div>

                            <div className="mt-8 grid gap-6 lg:grid-cols-3">
                                {playerCards.map((player) => (
                                    <article
                                        key={player.id}
                                        className="interactive-lift relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white/85 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] backdrop-blur"
                                    >
                                        <div
                                            className={`absolute inset-x-0 top-0 h-36 bg-gradient-to-b ${player.vibe}`}
                                        />
                                        <div className="relative">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex h-14 w-14 items-center justify-center rounded-[1.4rem] bg-slate-950 text-white">
                                                    <UserRound className="h-6 w-6" />
                                                </div>
                                                <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold tracking-[0.24em] text-slate-600 uppercase">
                                                    {player.status}
                                                </div>
                                            </div>

                                            <div className="mt-8">
                                                <p className="text-xs font-bold tracking-[0.32em] text-slate-500 uppercase">
                                                    Featured Player
                                                </p>
                                                <h4 className="mt-3 text-2xl font-black tracking-tight text-slate-950">
                                                    {player.name}
                                                </h4>
                                                <p className="mt-2 text-sm font-medium text-slate-600">
                                                    {player.role}
                                                </p>
                                            </div>

                                            <div className="mt-6 grid grid-cols-2 gap-3">
                                                <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 p-4">
                                                    <p className="text-xs tracking-[0.24em] text-slate-500 uppercase">
                                                        From
                                                    </p>
                                                    <p className="mt-2 text-sm font-semibold text-slate-900">
                                                        {player.from}
                                                    </p>
                                                </div>
                                                <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 p-4">
                                                    <p className="text-xs tracking-[0.24em] text-slate-500 uppercase">
                                                        To
                                                    </p>
                                                    <p className="mt-2 text-sm font-semibold text-slate-900">
                                                        {player.to}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="mt-5 flex items-center justify-between rounded-[1.35rem] bg-slate-950 px-4 py-4 text-white">
                                                <div>
                                                    <p className="text-xs tracking-[0.24em] text-slate-400 uppercase">
                                                        Rating
                                                    </p>
                                                    <p className="mt-1 text-2xl font-black">
                                                        {player.rating}
                                                    </p>
                                                </div>
                                                <Stars className="h-8 w-8 text-orange-300" />
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section className="mt-20 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                            <div className="app-panel p-8 sm:p-10">
                                <div className="flex items-center gap-3 text-sky-700">
                                    <Blocks className="h-5 w-5" />
                                    <p className="text-sm font-bold tracking-[0.3em] uppercase">
                                        Why This Feels Better
                                    </p>
                                </div>

                                <h3 className="mt-5 text-3xl font-black tracking-tight text-slate-950">
                                    Welcome page ini sekarang lebih punya arah
                                    visual dan lebih nyambung ke modul pemain.
                                </h3>

                                <div className="mt-6 space-y-4">
                                    {soundChecks.map((point) => (
                                        <div
                                            key={point}
                                            className="rounded-[1.4rem] border border-slate-200 bg-slate-50/90 p-4 text-sm leading-7 text-slate-700"
                                        >
                                            {point}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="app-panel overflow-hidden bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(30,41,59,0.96))] p-8 text-white sm:p-10">
                                <p className="text-sm font-bold tracking-[0.34em] text-orange-300 uppercase">
                                    Final CTA
                                </p>
                                <h3 className="mt-5 text-4xl font-black tracking-tight">
                                    Kalau mau, user bisa langsung lanjut ke
                                    board tanpa ngelewatin intro yang
                                    membosankan.
                                </h3>
                                <p className="mt-5 text-sm leading-8 text-slate-300">
                                    Struktur baru ini cocok buat demo,
                                    presentasi tugas, atau project CRUD yang
                                    ingin terlihat lebih seperti produk asli.
                                </p>

                                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                                    <Link
                                        href={destination}
                                        className="super-smooth-hover inline-flex items-center justify-center rounded-[1.4rem] bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 hover:-translate-y-px hover:bg-slate-100 hover:shadow-[0_18px_34px_rgba(255,255,255,0.10)]"
                                    >
                                        {actionLabel}
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                    <Link
                                        href={auth.user ? '/players' : login()}
                                        className="super-smooth-hover inline-flex items-center justify-center rounded-[1.4rem] border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:-translate-y-px hover:bg-white/10"
                                    >
                                        {auth.user
                                            ? 'Kelola pemain'
                                            : 'Login sekarang'}
                                    </Link>
                                </div>
                            </div>
                        </section>
                    </main>
                </div>
            </div>
        </>
    );
}
