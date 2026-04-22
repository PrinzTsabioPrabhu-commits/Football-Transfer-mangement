import { Link } from '@inertiajs/react';
import { Palette, Shield, UserRound } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn, toUrl } from '@/lib/utils';
import { edit as editAppearance } from '@/routes/appearance';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';
import type { NavItem } from '@/types';

const sidebarNavItems: NavItem[] = [
    {
        title: 'Profile',
        href: edit(),
        icon: UserRound,
    },
    {
        title: 'Security',
        href: editSecurity(),
        icon: Shield,
    },
    {
        title: 'Appearance',
        href: editAppearance(),
        icon: Palette,
    },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { isCurrentOrParentUrl } = useCurrentUrl();

    return (
        <div className="space-y-6">
            <section className="app-panel p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.35em] text-sky-600 uppercase">
                    Settings Hub
                </p>
                <h3 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                    Personalisasi akun dan keamanan Anda.
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                    Semua pengaturan dipusatkan dalam satu area dengan navigasi
                    tab custom, motion yang lembut, dan layout yang lebih
                    modern.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                    {sidebarNavItems.map((item, index) => {
                        const Icon = item.icon;
                        const isActive = isCurrentOrParentUrl(item.href);

                        return (
                            <Link
                                key={`${toUrl(item.href)}-${index}`}
                                href={item.href}
                                className={cn(
                                    'super-smooth-hover inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium',
                                    isActive
                                        ? 'bg-slate-950 text-white shadow-[0_15px_35px_rgba(15,23,42,0.18)]'
                                        : 'bg-slate-100 text-slate-700 hover:-translate-y-px hover:bg-slate-200/80 hover:text-slate-950 hover:shadow-[0_12px_24px_rgba(15,23,42,0.08)]',
                                )}
                            >
                                {Icon && <Icon className="h-4 w-4" />}
                                {item.title}
                            </Link>
                        );
                    })}
                </div>
            </section>

            <section className="app-panel p-6 sm:p-8">
                <div className="max-w-3xl space-y-10">{children}</div>
            </section>
        </div>
    );
}
