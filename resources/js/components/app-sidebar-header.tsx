
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Moon, Sun } from 'lucide-react';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
    isDark = false,
    onToggleTheme,
}: {
    breadcrumbs?: BreadcrumbItemType[];
    isDark?: boolean;
    onToggleTheme?: () => void;
}) {
    return (
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex min-w-0 items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>

            <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:bg-accent hover:text-accent-foreground cursor-pointer"
                aria-label={isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'}
            >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
                <span className="hidden sm:inline">
                    {isDark ? 'Tema Terang' : 'Tema Gelap'}
                </span>
            </button>
        </header>
    );
}
