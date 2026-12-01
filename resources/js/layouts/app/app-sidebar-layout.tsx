
import { useEffect, useState } from 'react';
import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import type { AppLayoutProps } from '@/types';

export default function AppSidebarLayout({
    children,
    breadcrumbs = [],
}: AppLayoutProps) {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        setIsDark(localStorage.getItem('admin-theme') === 'dark');
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark);
    }, [isDark]);

    useEffect(() => {
        return () => {
            document.documentElement.classList.remove('dark');
        };
    }, []);

    const toggleTheme = () => {
        setIsDark((current) => {
            const next = !current;
            localStorage.setItem('admin-theme', next ? 'dark' : 'light');
            return next;
        });
    };

    return (
        <AppShell variant="sidebar">
            <AppSidebar />
            <AppContent variant="sidebar" className="min-w-0 overflow-x-clip">
                <AppSidebarHeader
                    breadcrumbs={breadcrumbs}
                    isDark={isDark}
                    onToggleTheme={toggleTheme}
                />
                {children}
            </AppContent>
        </AppShell>
    );
}
