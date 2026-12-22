import { PanelLink } from '@pterodactyl/sdk';
import { Slot, View, type ViewProps } from '@pterodactyl/sdk/theme';

const btn = 'rounded-lg border border-border px-3 py-1.5 text-sm disabled:opacity-40';

export default function ServerList({ model }: ViewProps<'dashboard.serverList'>) {
    const { totals, pagination, scope, actions } = model;
    const stats = [
        ['Total server', totals.servers],
        ['Berjalan (halaman ini)', totals.runningOnPage],
        ['Mati (halaman ini)', totals.offlineOnPage],
    ] as const;

    return (
        <div className='page-width my-6 flex flex-col gap-5'>
            <Slot name='dashboard.before' />
            <div className='flex items-center justify-between gap-3'>
                <h1 className='text-2xl font-semibold tracking-tight'>Server</h1>
                {model.canViewOthers && (
                    <button type='button' className={btn} onClick={() => actions.setScope(scope === 'mine' ? 'others' : 'mine')}>
                        {scope === 'mine' ? 'Lihat milik orang lain' : 'Lihat milik saya'}
                    </button>
                )}
            </div>
            <dl className='grid gap-3 sm:grid-cols-[2fr_1fr_1fr]'>
                {stats.map(([label, value]) => (
                    <div key={label} className='rounded-2xl border border-border bg-card p-5'>
                        <dt className='text-sm text-muted-foreground'>{label}</dt>
                        <dd className='mt-2 text-3xl font-semibold tabular-nums'>{value}</dd>
                    </div>
                ))}
            </dl>
            {model.loading && <p className='text-muted-foreground'>Memuat server…</p>}
            {!model.loading && model.servers.length === 0 && <p className='text-muted-foreground'>Belum ada server.</p>}
            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                {model.servers.map(({ server, ...card }) => (
                    <div key={card.uuid} className='min-w-0'>
                        <Slot name='dashboard.serverRow.before' data={server} />
                        <PanelLink
                            destination={{ to: '/server/$id', params: { id: card.identifier } }}
                            className='block h-full rounded-2xl border border-border bg-card p-5 no-underline text-foreground hover:border-primary'
                        >
                            <View name='dashboard.serverCard' server={server} />
                        </PanelLink>
                        <Slot name='dashboard.serverRow.metrics.after' data={server} />
                        <Slot name='dashboard.serverRow.after' data={server} />
                    </div>
                ))}
            </div>
            {pagination && pagination.totalPages > 1 && (
                <div className='flex items-center justify-center gap-3 text-sm'>
                    <button type='button' className={btn} disabled={pagination.currentPage <= 1} onClick={() => actions.setPage(pagination.currentPage - 1)}>Sebelumnya</button>
                    {pagination.currentPage} / {pagination.totalPages}
                    <button type='button' className={btn} disabled={pagination.currentPage >= pagination.totalPages} onClick={() => actions.setPage(pagination.currentPage + 1)}>Berikutnya</button>
                </div>
            )}
            <Slot name='dashboard.after' />
        </div>
    );
}
