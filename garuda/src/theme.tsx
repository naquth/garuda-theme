import type { ReactNode } from 'react';
import { Main, defineTheme, lazyView } from '@pterodactyl/sdk/theme';

function AreaLayout({ children }: { children?: ReactNode }) {
    return <Main>{children}</Main>;
}

export default defineTheme({
    views: {
        'layout.app': lazyView(() => import('./views/Shell')),
        'layout.auth': lazyView(() => import('./views/AuthLayout')),
        'dashboard.serverList': lazyView(() => import('./views/ServerList')),
        'dashboard.serverCard': lazyView(() => import('./views/ServerCard')),
        'layout.server': AreaLayout,
        'layout.account': AreaLayout,
        'layout.admin': AreaLayout,
    },
});
