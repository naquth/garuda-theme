import { PanelLink } from '@pterodactyl/sdk';
import { Slot, View, type ViewProps } from '@pterodactyl/sdk/theme';

const btn = 'rounded-lg border border-border px-3 py-1.5 text-sm disabled:opacity-40';

export default function ServerList({ model }: ViewProps<'dashboard.serverList'>) {
    const { totals, pagination, scope, actions } = model;
    const stats = [
        ['Total', totals.servers],
        ['Berjalan', totals.runningOnPage],
        ['Mati', totals.offlineOnPage],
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
            <dl className='grid grid-cols-3 gap-3'>
                {stats.map(([label, value]) => (
                    <div key={label} className='rounded-xl border border-border bg-card p-3 sm:p-4'>
                        <dt className='text-xs text-muted-foreground sm:text-sm'>{label}</dt>
                        <dd className='mt-1 text-2xl font-semibold tabular-nums'>{value}</dd>
                    </div>
                ))}
            </dl>
            {model.loading && <p className='text-muted-foreground'>Memuat server…</p>}
            {!model.loading && model.servers.length === 0 && <p className='text-muted-foreground'>Belum ada server.</p>}
            {/* Pengelompokan memakai CSS: status tiap server baru diketahui di dalam kartunya (data-group). */}
            <div className='group/list grid grid-cols-1 gap-2 lg:grid-cols-2'>
                <h2 className='order-1 col-span-full mt-2 hidden text-sm font-medium text-warning group-has-[[data-group=alert]]/list:block'>
                    Perlu perhatian
                </h2>
                <h2 className='order-3 col-span-full mt-2 hidden text-sm font-medium text-primary group-has-[[data-group=ok]]/list:block'>
                    Normal
                </h2>
                {model.servers.map(({ server, ...card }) => (
                    <div key={card.uuid} className='order-4 min-w-0 has-[[data-group=alert]]:order-2'>
                        <Slot name='dashboard.serverRow.before' data={server} />
                        <PanelLink
                            destination={{ to: '/server/$id', params: { id: card.identifier } }}
                            className='block rounded-lg border border-l-4 border-border border-l-primary bg-card px-4 py-3 no-underline text-foreground hover:bg-foreground/5 has-[[data-group=alert]]:border-l-warning'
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
