import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, PencilLine, ShieldCheck } from 'lucide-react';
import { Player } from '../../types';

interface Props {
    player: Player;
}

export default function Edit({ player }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: player.name,
        club_from: player.club_from,
        club_to: player.club_to,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/players/${player.id}`);
    };

    return (
        <>
            <Head title="Edit Pemain" />

            <div className="space-y-6 px-1 pb-6">
                <section className="app-panel p-8 sm:p-10">
                    <Link
                        href="/players"
                        className="super-smooth-hover inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:-translate-y-px hover:border-slate-300 hover:text-slate-950 hover:shadow-[0_12px_24px_rgba(15,23,42,0.06)]"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke daftar pemain
                    </Link>

                    <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700">
                                <PencilLine className="h-4 w-4" />
                                Update data pemain
                            </div>

                            <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950">
                                Perbarui data {player.name} dengan panel edit
                                yang lebih terstruktur dan lebih elegan.
                            </h1>
                            <p className="mt-5 text-sm leading-8 text-slate-600">
                                Form edit dibangun agar pengguna bisa fokus pada
                                perubahan yang penting, dengan ritme visual yang
                                lebih lembut dan lebih premium.
                            </p>

                            <div className="mt-8 space-y-4">
                                {[
                                    'Nama pemain tetap jadi anchor utama agar konteks tidak hilang.',
                                    'Tiga input inti dibiarkan dominan dan tidak bersaing dengan elemen dekoratif.',
                                    'State simpan dan batal dibuat lebih yakin, tapi tetap terasa lembut.',
                                ].map((item) => (
                                    <div
                                        key={item}
                                        className="interactive-lift app-panel p-4 text-sm leading-7 text-slate-700"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="app-panel space-y-5 p-6 sm:p-8"
                        >
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-sm font-semibold text-slate-900"
                                >
                                    Nama pemain
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    className="soft-ring mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400"
                                    required
                                />
                                {errors.name && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="club_from"
                                    className="block text-sm font-semibold text-slate-900"
                                >
                                    Klub asal
                                </label>
                                <input
                                    id="club_from"
                                    type="text"
                                    value={data.club_from}
                                    onChange={(e) =>
                                        setData('club_from', e.target.value)
                                    }
                                    className="soft-ring mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400"
                                    required
                                />
                                {errors.club_from && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {errors.club_from}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="club_to"
                                    className="block text-sm font-semibold text-slate-900"
                                >
                                    Klub tujuan
                                </label>
                                <input
                                    id="club_to"
                                    type="text"
                                    value={data.club_to}
                                    onChange={(e) =>
                                        setData('club_to', e.target.value)
                                    }
                                    className="soft-ring mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400"
                                    required
                                />
                                {errors.club_to && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {errors.club_to}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-3 pt-3">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="super-smooth-hover inline-flex items-center rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white hover:-translate-y-px hover:bg-slate-900 hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)] disabled:transform-none disabled:opacity-50"
                                >
                                    {processing
                                        ? 'Menyimpan...'
                                        : 'Simpan perubahan'}
                                    {!processing && (
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    )}
                                </button>
                                <Link
                                    href="/players"
                                    className="super-smooth-hover inline-flex items-center rounded-2xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:-translate-y-px hover:border-slate-400 hover:text-slate-950 hover:shadow-[0_12px_24px_rgba(15,23,42,0.06)]"
                                >
                                    Batal
                                </Link>
                            </div>

                            <div className="rounded-[1.5rem] border border-sky-200 bg-sky-50 px-4 py-4 text-sm leading-7 text-sky-700">
                                <div className="flex items-center gap-2 font-medium">
                                    <ShieldCheck className="h-4 w-4" />
                                    Panel edit ini dirancang untuk memberi rasa
                                    kontrol yang lebih tenang saat mengubah data
                                    pemain.
                                </div>
                            </div>
                        </form>
                    </div>
                </section>
            </div>
        </>
    );
}
