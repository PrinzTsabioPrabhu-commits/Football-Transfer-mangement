import { Head } from '@inertiajs/react';
import { MonitorCog, Sparkles } from 'lucide-react';
import AppearanceTabs from '@/components/appearance-tabs';
import { edit as editAppearance } from '@/routes/appearance';

export default function Appearance() {
    return (
        <>
            <Head title="Appearance settings" />

            <div className="space-y-6">
                <section className="app-panel p-6 sm:p-8">
                    <div className="flex items-center gap-3 text-sky-600">
                        <MonitorCog className="h-5 w-5" />
                        <p className="text-xs font-semibold tracking-[0.35em] uppercase">
                            Appearance settings
                        </p>
                    </div>

                    <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
                        Atur tampilan workspace agar sesuai preferensi Anda.
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-600">
                        Halaman appearance kini dibungkus lebih layak dengan
                        konteks yang jelas, sehingga mode tampilan tidak terasa
                        seperti kontrol kecil yang terisolasi.
                    </p>
                </section>

                <section className="app-panel p-6 sm:p-8">
                    <div className="flex items-center gap-2 text-amber-600">
                        <Sparkles className="h-4 w-4" />
                        <p className="text-sm font-medium">
                            Pilih mode tampilan yang paling nyaman untuk Anda
                            gunakan sehari-hari.
                        </p>
                    </div>

                    <div className="mt-6">
                        <AppearanceTabs />
                    </div>
                </section>
            </div>
        </>
    );
}

Appearance.layout = {
    breadcrumbs: [
        {
            title: 'Appearance settings',
            href: editAppearance(),
        },
    ],
};
