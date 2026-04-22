import { Head, Link, usePage } from '@inertiajs/react';
import { login } from '@/routes';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Selamat Datang" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50">
                {/* Navigation */}
                <nav className="border-b border-slate-200 bg-white">
                    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl font-bold text-slate-900">
                                Manajemen Pemain Bola
                            </h1>
                            <div className="flex gap-3">
                                {auth.user ? (
                                    <Link
                                        href="/players"
                                        className="inline-flex items-center rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-700"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <Link
                                        href={login()}
                                        className="inline-flex items-center rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-700"
                                    >
                                        Masuk
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Hero */}
                <div className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                    <div className="mx-auto max-w-4xl text-center">
                        <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                            Kelola Data Pemain Bola Dengan Mudah
                        </h2>
                        <p className="mt-6 text-lg text-slate-600">
                            Aplikasi manajemen pemain bola yang sederhana dan
                            modern. Tambah, ubah, dan hapus data pemain dengan
                            mudah.
                        </p>
                        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            {!auth.user && (
                                <Link
                                    href={login()}
                                    className="inline-flex items-center rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700"
                                >
                                    Mulai Sekarang
                                    <svg
                                        className="ml-2 h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                                        />
                                    </svg>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>

                {/* Features */}
                <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h3 className="text-2xl font-bold text-slate-900">
                            Fitur Utama
                        </h3>
                    </div>
                    <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {/* Feature 1 */}
                        <div className="rounded-xl border border-slate-200 bg-white p-8">
                            <div className="mb-4 inline-flex rounded-lg bg-blue-100 p-3">
                                <svg
                                    className="h-6 w-6 text-blue-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                    />
                                </svg>
                            </div>
                            <h4 className="font-semibold text-slate-900">
                                Tambah Pemain
                            </h4>
                            <p className="mt-2 text-slate-600">
                                Tambahkan data pemain baru dengan mudah melalui
                                form yang intuitif.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="rounded-xl border border-slate-200 bg-white p-8">
                            <div className="mb-4 inline-flex rounded-lg bg-blue-100 p-3">
                                <svg
                                    className="h-6 w-6 text-blue-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                    />
                                </svg>
                            </div>
                            <h4 className="font-semibold text-slate-900">
                                Edit Data
                            </h4>
                            <p className="mt-2 text-slate-600">
                                Perbarui informasi pemain kapan saja dengan
                                beberapa klik.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="rounded-xl border border-slate-200 bg-white p-8">
                            <div className="mb-4 inline-flex rounded-lg bg-blue-100 p-3">
                                <svg
                                    className="h-6 w-6 text-blue-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                    />
                                </svg>
                            </div>
                            <h4 className="font-semibold text-slate-900">
                                Hapus Pemain
                            </h4>
                            <p className="mt-2 text-slate-600">
                                Hapus data pemain yang tidak diperlukan dengan
                                aman.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-slate-200 bg-white py-12">
                    <div className="mx-auto max-w-7xl px-4 text-center text-slate-600 sm:px-6 lg:px-8">
                        <p>
                            © 2026 Manajemen Pemain Bola. Semua hak dilindungi.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
