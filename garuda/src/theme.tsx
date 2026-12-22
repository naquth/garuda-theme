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
        'page.server.console': lazyView(() => import('./views/ConsolePage')),
        'server.stats': lazyView(() => import('./views/Stats')),
        'server.graphs': lazyView(() => import('./views/Graphs')),
        'layout.server': lazyView(() => import('./views/ServerLayout')),
        'layout.account': AreaLayout,
        'layout.admin': AreaLayout,
    },
});
