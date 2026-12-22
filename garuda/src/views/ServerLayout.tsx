import { NamedIcon, cn } from '@pterodactyl/sdk';
import { Main, Navigation, NavigationLink, Slot, View, type ViewProps } from '@pterodactyl/sdk/theme';

const tab = [
    'flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground no-underline',
    'hover:bg-foreground/5 data-[status=active]:bg-primary data-[status=active]:text-primary-foreground',
].join(' ');

export default function ServerLayout({ model, children }: ViewProps<'layout.server'>) {
    const items = model.adminLink ? [...model.nav.items, model.adminLink] : model.nav.items;
    const running = model.state === 'running';

    return (
        <>
            <header className='page-width mt-4'>
                <div className='overflow-hidden rounded-3xl border border-border bg-card'>
                    <div className='flex flex-wrap items-center justify-between gap-4 bg-linear-to-r from-primary/25 to-transparent p-5'>
                        <div className='min-w-0 flex-1'>
                        <p className='flex items-center gap-2 text-sm text-muted-foreground'>
                            <span className={cn('size-2.5 rounded-full', running ? 'bg-success' : 'bg-muted-foreground')} />
                            {model.state ?? 'tidak diketahui'}
                        </p>
                        <h1 className='mt-1 truncate text-3xl font-semibold tracking-tight'>{model.name}</h1>
                        </div>
                        <div className='w-full sm:w-80'>
                            <View name='server.power' />
                        </div>
                    </div>
                    <div className='border-t border-border px-4 py-3'>
                        <View name='server.stats' />
                    </div>
                    <nav aria-label='Server' className='flex gap-1 overflow-x-auto border-t border-border p-2'>
                        <Slot name='server.navigation.before' data={model.server} />
                        <Navigation items={items}>
                            {(item, { badge }) => (
                                <NavigationLink item={item} className={tab}>
                                    {item.icon && <NamedIcon name={item.icon} size={16} aria-hidden />}
                                    {item.label}
                                    {badge}
                                </NavigationLink>
                            )}
                        </Navigation>
                        <Slot name='server.navigation.after' data={model.server} />
                    </nav>
                </div>
            </header>
            <Main>{children}</Main>
        </>
    );
}
