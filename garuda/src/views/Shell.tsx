import { useEffect, useState } from 'react';
import { LogOut, Menu, Moon, Sun } from 'lucide-react';
import { Avatar, NamedIcon, PanelLink, SpinnerOverlay, cn, usePanelLocation } from '@pterodactyl/sdk';
import { Main, Slot, View, type ViewProps } from '@pterodactyl/sdk/theme';
import AreaNav from './AreaNav';

const item = [
    'flex items-center gap-3 rounded-md px-3 py-1.5 text-sm text-muted-foreground no-underline',
    'hover:bg-foreground/5 hover:text-foreground data-[status=active]:bg-primary/10 data-[status=active]:font-medium data-[status=active]:text-foreground',
].join(' ');

/** A sidebar beside the page on large screens, and a drawer behind a menu button below them. */
export default function Shell({ model, children }: ViewProps<'layout.app'>) {
    const { brand, user, scheme, setScheme } = model;
    const SchemeIcon = scheme === 'dark' ? Sun : Moon;
    const [open, setOpen] = useState(false);
    const { pathname } = usePanelLocation();

    // Close the drawer when one of its links navigates.
    useEffect(() => setOpen(false), [pathname]);

    return (
        <div className='min-h-dvh lg:flex'>
            <SpinnerOverlay visible={model.signingOut} fixed />
            <aside
                id='sidebar'
                className={cn(
                    'flex-col gap-6 rounded-2xl border border-border bg-sidebar p-3 lg:sticky lg:top-3 lg:flex lg:m-3 lg:mr-0 lg:h-[calc(100dvh-1.5rem)] lg:w-sidebar lg:shrink-0 lg:overflow-y-auto',
                    open ? 'flex' : 'hidden'
                )}
            >
                <PanelLink destination={{ to: '/' }} className='flex h-10 items-center px-3 font-semibold no-underline'>
                    {brand.logoUrl ? <img src={brand.logoUrl} alt={brand.name} className='h-8 w-auto' /> : brand.name}
                </PanelLink>
                <nav aria-label='Main' className='flex gap-1 border-b border-border pb-3'>
                    <Slot name='nav.items.before' />
                    {model.links.map((link) => (
                        <PanelLink key={link.id} destination={link.destination} exact={link.exact} className={item} aria-label={link.label} title={link.label}>
                            <NamedIcon name={link.icon} size={16} aria-hidden />
                        </PanelLink>
                    ))}
                    <Slot name='nav.items.after' />
                </nav>
                {model.area.kind !== 'server' && <AreaNav area={model.area} />}
            </aside>
            <div className='flex min-w-0 flex-1 flex-col'>
                <header className='sticky top-0 z-10 flex h-14 items-center gap-2 border-b border-border bg-background/90 px-4 backdrop-blur'>
            <button
                type='button'
                aria-expanded={open}
                aria-controls='sidebar'
                aria-label='Menu'
                onClick={() => setOpen(!open)}
                className={cn(item, 'shrink-0 lg:hidden')}
            >
                <Menu className='size-4' aria-hidden />
            </button>

                    <View name='app.search' className={cn(item, 'w-full max-w-xs border border-border')} />
                    <div className='ml-auto flex items-center gap-1'>
                        {setScheme && (
                            <button
                                type='button'
                                aria-label={scheme === 'dark' ? 'Mode terang' : 'Mode gelap'}
                                onClick={() => setScheme(scheme === 'dark' ? 'light' : 'dark')}
                                className={item}
                            >
                                <SchemeIcon className='size-4' aria-hidden />
                            </button>
                        )}
                        <Avatar name={user.uuid} size={28} />
                        <span className='hidden text-sm sm:block'>{user.username}</span>
                        <button type='button' aria-label='Keluar' onClick={model.signOut} className={item}>
                            <LogOut className='size-4' aria-hidden />
                        </button>
                    </div>
                </header>
                <Main className='min-w-0 flex-1'>{children}</Main>
            </div>
        </div>
    );
}
