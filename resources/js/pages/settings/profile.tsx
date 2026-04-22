import { Form, Head, Link, usePage } from '@inertiajs/react';
import { Mail, ShieldCheck, UserRound } from 'lucide-react';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import DeleteUser from '@/components/delete-user';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/profile';
import { send } from '@/routes/verification';

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Profile settings" />

            <div className="space-y-6">
                <section className="app-panel p-6 sm:p-8">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-[0.35em] text-sky-600 uppercase">
                                Profile settings
                            </p>
                            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                                Perbarui identitas akun Anda dengan panel yang
                                lebih rapi.
                            </h2>
                            <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-600">
                                Halaman profil kini terasa lebih layak jadi
                                bagian penting produk: tenang, jelas, dan tidak
                                lagi seperti form utilitarian biasa.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:min-w-[260px]">
                            {[
                                {
                                    icon: UserRound,
                                    label: 'Nama aktif',
                                    value: String(auth.user.name),
                                },
                                {
                                    icon: Mail,
                                    label: 'Email aktif',
                                    value: String(auth.user.email),
                                },
                            ].map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.label}
                                        className="interactive-lift app-panel p-4"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="rounded-2xl bg-slate-950 p-3 text-white">
                                                <Icon className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold tracking-[0.25em] text-slate-500 uppercase">
                                                    {item.label}
                                                </p>
                                                <p className="mt-2 text-sm font-semibold text-slate-950">
                                                    {item.value}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section className="app-panel p-6 sm:p-8">
                    <Form
                        {...ProfileController.update.form()}
                        options={{
                            preserveScroll: true,
                        }}
                        className="space-y-6"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="name">Nama</Label>

                                        <Input
                                            id="name"
                                            className="mt-1 block w-full"
                                            defaultValue={auth.user.name}
                                            name="name"
                                            required
                                            autoComplete="name"
                                            placeholder="Nama lengkap"
                                        />

                                        <InputError
                                            className="mt-2"
                                            message={errors.name}
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="email">Email</Label>

                                        <Input
                                            id="email"
                                            type="email"
                                            className="mt-1 block w-full"
                                            defaultValue={auth.user.email}
                                            name="email"
                                            required
                                            autoComplete="username"
                                            placeholder="nama@email.com"
                                        />

                                        <InputError
                                            className="mt-2"
                                            message={errors.email}
                                        />
                                    </div>
                                </div>

                                {mustVerifyEmail &&
                                    auth.user.email_verified_at === null && (
                                        <div className="rounded-[1.5rem] border border-amber-200 bg-amber-50 p-5">
                                            <p className="text-sm leading-7 text-amber-800">
                                                Email Anda belum terverifikasi.{' '}
                                                <Link
                                                    href={send()}
                                                    as="button"
                                                    className="super-smooth-hover font-medium text-amber-900 underline decoration-amber-300 underline-offset-4 hover:decoration-amber-600"
                                                >
                                                    Kirim ulang email verifikasi
                                                </Link>
                                            </p>

                                            {status ===
                                                'verification-link-sent' && (
                                                <div className="mt-3 text-sm font-medium text-emerald-700">
                                                    Link verifikasi baru sudah
                                                    dikirim ke email Anda.
                                                </div>
                                            )}
                                        </div>
                                    )}

                                <div className="flex items-center gap-4">
                                    <Button
                                        disabled={processing}
                                        data-test="update-profile-button"
                                    >
                                        Simpan profil
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </section>

                <section className="app-panel p-6 sm:p-8">
                    <div className="flex items-center gap-3 text-rose-700">
                        <ShieldCheck className="h-5 w-5" />
                        <p className="text-sm font-semibold tracking-[0.3em] uppercase">
                            Danger zone
                        </p>
                    </div>
                    <div className="mt-5">
                        <DeleteUser />
                    </div>
                </section>
            </div>
        </>
    );
}

Profile.layout = {
    breadcrumbs: [
        {
            title: 'Profile settings',
            href: edit(),
        },
    ],
};
