import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, CirclePlus, Sparkles } from 'lucide-react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        club_from: '',
        club_to: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/players');
    };

    return (
        <>
            <Head title="Tambah Pemain" />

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
                            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
                                <Sparkles className="h-4 w-4" />
                                Form pemain baru
                            </div>

                            <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950">
                                Tambahkan data pemain dengan panel yang lebih
                                fokus dan lebih meyakinkan.
                            </h1>
                            <p className="mt-5 text-sm leading-8 text-slate-600">
                                Form ini tidak lagi terasa seperti halaman CRUD
                                biasa. Ia dibuat lebih tenang, lebih nyaman
                                dibaca, dan lebih pantas untuk demo.
                            </p>

                            <div className="mt-8 space-y-4">
                                {[
                                    'Nama pemain menjadi fokus utama saat pertama kali membuka form.',
                                    'Input diberi ruang bernapas lebih luas agar tidak terasa sempit.',
                                    'Aksi simpan dan batal terasa lebih jelas tanpa terlalu ramai.',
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
                                    placeholder="Contoh: Cristiano Ronaldo"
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
                                    placeholder="Contoh: Manchester United"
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
                                    placeholder="Contoh: Al Nassr"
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
                                        : 'Simpan pemain'}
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

                            <div className="rounded-[1.5rem] border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm leading-7 text-emerald-700">
                                <div className="flex items-center gap-2 font-medium">
                                    <CirclePlus className="h-4 w-4" />
                                    Form siap menambahkan pemain baru ke
                                    transfer board.
                                </div>
                            </div>
                        </form>
                    </div>
                </section>
            </div>
        </>
    );
}
