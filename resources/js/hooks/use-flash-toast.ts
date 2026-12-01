
import { router } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import type { FlashToast } from '@/types/ui';

type FlashData = {
    toast?: FlashToast;
    success?: string | null;
};

type PagePropsWithFlash = {
    flash?: FlashData;
};

export function useFlashToast(): void {
    useEffect(() => {
        return router.on('success', (event) => {
            const props = event.detail.page.props as PagePropsWithFlash;
            const flash = props.flash;

            if (flash?.toast) {
                const data = flash.toast;
                toast[data.type](data.message);
                return;
            }

            if (flash?.success) {
                toast.success(flash.success);
            }
        });
    }, []);
}
