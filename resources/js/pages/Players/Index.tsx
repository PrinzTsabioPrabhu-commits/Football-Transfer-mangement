import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarDays,
    PencilLine,
    Plus,
    Sparkles,
    Trash2,
    Trophy,
    Users2,
} from 'lucide-react';
import { Player } from '../../types';

interface Props {
    players: Player[];
}

const summaryCards = (count: number) => [
    { label: 'Data aktif', value: count.toString().padStart(2, '0') },
    { label: 'Tampilan', value: 'Editorial' },
    { label: 'Interaksi', value: 'Super halus' },
];

export default function Index({ players }: Props) {
    return (
        <>
            <Head title="Pemain Bola" />

            <div className="space-y-6 px-1 pb-6">
                <section className="app-panel overflow-hidden p-8 sm:p-10">
                    <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700">
                                <Sparkles className="h-4 w-4" />
                                Player transfer board redesigned
                            </div>

                            <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                                Daftar pemain sekarang tampil lebih tegas, lebih
                                rapi, dan lebih nyaman dipakai.
                            </h1>

                            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
                                Halaman ini dibangun ulang supaya tabel terasa
                                lebih editorial, call to action lebih jelas, dan
                                aksi edit atau hapus terasa cepat tanpa
                                kehilangan kesan premium.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link
                                    href="/players/create"
                                    className="super-smooth-hover inline-flex items-center rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white hover:-translate-y-px hover:bg-slate-900 hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)]"
                                >
                                    <Plus className="mr-2 h-4 w-4" />
                                    Tambah pemain
                                </Link>
                                <div className="inline-flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm text-slate-600">
                                    Total pemain:{' '}
                                    <span className="ml-2 font-semibold text-slate-950">
                                        {players.length}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="grid gap-4">
                            {summaryCards(players.length).map((item) => (
                                <div
                                    key={item.label}
                                    className="interactive-lift app-panel p-5"
                                >
                                    <p className="text-xs font-semibold tracking-[0.3em] text-sky-600 uppercase">
                                        {item.label}
                                    </p>
                                    <p className="mt-3 text-2xl font-black text-slate-950">
                                        {item.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {players.length === 0 ? (
                    <section className="app-panel p-10 text-center sm:p-14">
                        <div className="mx-auto max-w-xl">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-950 text-white">
                                <Users2 className="h-7 w-7" />
                            </div>
                            <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-950">
                                Belum ada data pemain.
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-slate-600">
                                Isi tabel ini dari halaman tambah pemain agar
                                transfer board Anda langsung hidup dan siap
                                dikelola.
                            </p>
                            <Link
                                href="/players/create"
                                className="super-smooth-hover mt-8 inline-flex items-center rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white hover:-translate-y-px hover:bg-slate-900 hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)]"
                            >
                                Tambah pemain pertama
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </div>
                    </section>
                ) : (
                    <>
                        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                            <div className="app-panel overflow-hidden">
                                <div className="border-b border-slate-200 px-6 py-5 sm:px-8">
                                    <h2 className="text-xl font-bold text-slate-950">
                                        Transfer board
                                    </h2>
                                    <p className="mt-2 text-sm leading-7 text-slate-600">
                                        Tabel pemain disusun ulang agar scanning
                                        informasi jauh lebih cepat dan aksi
                                        tetap terasa premium.
                                    </p>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="min-w-full">
                                        <thead className="bg-slate-50/90">
                                            <tr>
                                                <th className="px-8 py-4 text-left text-xs font-semibold tracking-[0.25em] text-slate-500 uppercase">
                                                    Pemain
                                                </th>
                                                <th className="px-8 py-4 text-left text-xs font-semibold tracking-[0.25em] text-slate-500 uppercase">
                                                    Klub asal
                                                </th>
                                                <th className="px-8 py-4 text-left text-xs font-semibold tracking-[0.25em] text-slate-500 uppercase">
                                                    Klub tujuan
                                                </th>
                                                <th className="px-8 py-4 text-right text-xs font-semibold tracking-[0.25em] text-slate-500 uppercase">
                                                    Aksi
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-200">
                                            {players.map((player) => (
                                                <tr
                                                    key={player.id}
                                                    className="super-smooth-hover bg-white hover:bg-slate-50/75"
                                                >
                                                    <td className="px-8 py-5">
                                                        <div>
                                                            <p className="text-base font-semibold text-slate-950">
                                                                {player.name}
                                                            </p>
                                                            <p className="mt-1 text-sm text-slate-500">
                                                                Ditambahkan{' '}
                                                                {new Date(
                                                                    player.created_at,
                                                                ).toLocaleDateString(
                                                                    'id-ID',
                                                                )}
                                                            </p>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5 text-sm text-slate-700">
                                                        {player.club_from}
                                                    </td>
                                                    <td className="px-8 py-5 text-sm text-slate-700">
                                                        {player.club_to}
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <div className="flex justify-end gap-3">
                                                            <Link
                                                                href={`/players/${player.id}/edit`}
                                                                className="super-smooth-hover inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 hover:-translate-y-px hover:bg-sky-100/80 hover:shadow-[0_10px_20px_rgba(14,165,233,0.10)]"
                                                            >
                                                                <PencilLine className="mr-2 h-4 w-4" />
                                                                Edit
                                                            </Link>
                                                            <Link
                                                                href={`/players/${player.id}`}
                                                                method="delete"
                                                                as="button"
                                                                className="super-smooth-hover inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-700 hover:-translate-y-px hover:bg-rose-100/80 hover:shadow-[0_10px_20px_rgba(244,63,94,0.10)]"
                                                                onClick={(
                                                                    e,
                                                                ) => {
                                                                    if (
                                                                        !confirm(
                                                                            'Apakah Anda yakin ingin menghapus pemain ini?',
                                                                        )
                                                                    ) {
                                                                        e.preventDefault();
                                                                    }
                                                                }}
                                                            >
                                                                <Trash2 className="mr-2 h-4 w-4" />
                                                                Hapus
                                                            </Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="grid gap-6">
                                <div className="app-panel p-6">
                                    <div className="inline-flex rounded-2xl bg-slate-950 p-3 text-white">
                                        <Trophy className="h-5 w-5" />
                                    </div>
                                    <h3 className="mt-5 text-xl font-bold text-slate-950">
                                        Struktur data lebih tegas
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        Nama pemain, asal klub, dan tujuan klub
                                        kini terlihat lebih jelas dalam satu
                                        rhythm visual yang lebih rapi.
                                    </p>
                                </div>

                                <div className="app-panel p-6">
                                    <div className="inline-flex rounded-2xl bg-slate-950 p-3 text-white">
                                        <CalendarDays className="h-5 w-5" />
                                    </div>
                                    <h3 className="mt-5 text-xl font-bold text-slate-950">
                                        Konteks lebih lengkap
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        Setiap baris punya informasi waktu input
                                        supaya daftar tidak terasa seperti tabel
                                        datar yang dingin.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </>
                )}
            </div>
        </>
    );
}
