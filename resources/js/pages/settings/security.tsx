import { Form, Head } from '@inertiajs/react';
import { ShieldCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import SecurityController from '@/actions/App/Http/Controllers/Settings/SecurityController';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TwoFactorRecoveryCodes from '@/components/two-factor-recovery-codes';
import TwoFactorSetupModal from '@/components/two-factor-setup-modal';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useTwoFactorAuth } from '@/hooks/use-two-factor-auth';
import { edit } from '@/routes/security';
import { disable, enable } from '@/routes/two-factor';

type Props = {
    canManageTwoFactor?: boolean;
    requiresConfirmation?: boolean;
    twoFactorEnabled?: boolean;
};

export default function Security({
    canManageTwoFactor = false,
    requiresConfirmation = false,
    twoFactorEnabled = false,
}: Props) {
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    const {
        qrCodeSvg,
        hasSetupData,
        manualSetupKey,
        clearSetupData,
        clearTwoFactorAuthData,
        fetchSetupData,
        recoveryCodesList,
        fetchRecoveryCodes,
        errors,
    } = useTwoFactorAuth();
    const [showSetupModal, setShowSetupModal] = useState<boolean>(false);
    const prevTwoFactorEnabled = useRef(twoFactorEnabled);

    useEffect(() => {
        if (prevTwoFactorEnabled.current && !twoFactorEnabled) {
            clearTwoFactorAuthData();
        }

        prevTwoFactorEnabled.current = twoFactorEnabled;
    }, [twoFactorEnabled, clearTwoFactorAuthData]);

    return (
        <>
            <Head title="Security settings" />

            <div className="space-y-6">
                <section className="app-panel p-6 sm:p-8">
                    <p className="text-xs font-semibold tracking-[0.35em] text-sky-600 uppercase">
                        Security settings
                    </p>
                    <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                        Keamanan akun kini tampil lebih tegas dan lebih mudah
                        dipahami.
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-600">
                        Password dan two-factor authentication sekarang
                        dibungkus dalam panel yang lebih modern agar terasa
                        lebih penting dan lebih terarah.
                    </p>
                </section>

                <section className="app-panel p-6 sm:p-8">
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-slate-950">
                            Update password
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-slate-600">
                            Pastikan akun Anda memakai password yang panjang dan
                            kuat.
                        </p>
                    </div>

                    <Form
                        {...SecurityController.update.form()}
                        options={{
                            preserveScroll: true,
                        }}
                        resetOnError={[
                            'password',
                            'password_confirmation',
                            'current_password',
                        ]}
                        resetOnSuccess
                        onError={(formErrors) => {
                            if (formErrors.password) {
                                passwordInput.current?.focus();
                            }

                            if (formErrors.current_password) {
                                currentPasswordInput.current?.focus();
                            }
                        }}
                        className="space-y-6"
                    >
                        {({ errors: formErrors, processing }) => (
                            <>
                                <div className="grid gap-6 md:grid-cols-3">
                                    <div className="grid gap-2">
                                        <Label htmlFor="current_password">
                                            Password sekarang
                                        </Label>

                                        <PasswordInput
                                            id="current_password"
                                            ref={currentPasswordInput}
                                            name="current_password"
                                            className="mt-1 block w-full"
                                            autoComplete="current-password"
                                            placeholder="Password sekarang"
                                        />

                                        <InputError
                                            message={
                                                formErrors.current_password
                                            }
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="password">
                                            Password baru
                                        </Label>

                                        <PasswordInput
                                            id="password"
                                            ref={passwordInput}
                                            name="password"
                                            className="mt-1 block w-full"
                                            autoComplete="new-password"
                                            placeholder="Password baru"
                                        />

                                        <InputError
                                            message={formErrors.password}
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="password_confirmation">
                                            Konfirmasi password
                                        </Label>

                                        <PasswordInput
                                            id="password_confirmation"
                                            name="password_confirmation"
                                            className="mt-1 block w-full"
                                            autoComplete="new-password"
                                            placeholder="Konfirmasi password"
                                        />

                                        <InputError
                                            message={
                                                formErrors.password_confirmation
                                            }
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <Button
                                        disabled={processing}
                                        data-test="update-password-button"
                                    >
                                        Simpan password
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </section>

                {canManageTwoFactor && (
                    <section className="app-panel p-6 sm:p-8">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-slate-950">
                                Two-factor authentication
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                Tambahkan lapisan keamanan ekstra ke akun Anda.
                            </p>
                        </div>

                        {twoFactorEnabled ? (
                            <div className="flex flex-col items-start gap-4">
                                <p className="text-sm leading-7 text-slate-600">
                                    Akun Anda sudah memakai verifikasi dua
                                    langkah. Gunakan recovery codes dan kontrol
                                    di bawah untuk mengelolanya.
                                </p>

                                <Form {...disable.form()}>
                                    {({ processing }) => (
                                        <Button
                                            variant="destructive"
                                            type="submit"
                                            disabled={processing}
                                        >
                                            Disable 2FA
                                        </Button>
                                    )}
                                </Form>

                                <TwoFactorRecoveryCodes
                                    recoveryCodesList={recoveryCodesList}
                                    fetchRecoveryCodes={fetchRecoveryCodes}
                                    errors={errors}
                                />
                            </div>
                        ) : (
                            <div className="flex flex-col items-start gap-4">
                                <p className="text-sm leading-7 text-slate-600">
                                    Saat diaktifkan, Anda akan diminta
                                    memasukkan kode aman saat login dari
                                    aplikasi authenticator.
                                </p>

                                {hasSetupData ? (
                                    <Button
                                        onClick={() => setShowSetupModal(true)}
                                    >
                                        <ShieldCheck />
                                        Continue setup
                                    </Button>
                                ) : (
                                    <Form
                                        {...enable.form()}
                                        onSuccess={() =>
                                            setShowSetupModal(true)
                                        }
                                    >
                                        {({ processing }) => (
                                            <Button
                                                type="submit"
                                                disabled={processing}
                                            >
                                                Enable 2FA
                                            </Button>
                                        )}
                                    </Form>
                                )}
                            </div>
                        )}

                        <TwoFactorSetupModal
                            isOpen={showSetupModal}
                            onClose={() => setShowSetupModal(false)}
                            requiresConfirmation={requiresConfirmation}
                            twoFactorEnabled={twoFactorEnabled}
                            qrCodeSvg={qrCodeSvg}
                            manualSetupKey={manualSetupKey}
                            clearSetupData={clearSetupData}
                            fetchSetupData={fetchSetupData}
                            errors={errors}
                        />
                    </section>
                )}
            </div>
        </>
    );
}

Security.layout = {
    breadcrumbs: [
        {
            title: 'Security settings',
            href: edit(),
        },
    ],
};
