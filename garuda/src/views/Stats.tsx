import { bytesToString, cn } from '@pterodactyl/sdk';
import type { ViewProps } from '@pterodactyl/sdk/theme';

export default function Stats({ model, className }: ViewProps<'server.stats'>) {
    const meters = [
        { label: 'CPU', ...model.cpu, format: (v: number) => `${v.toFixed(1)}%` },
        { label: 'Memori', ...model.memory, format: (v: number) => bytesToString(v) },
        { label: 'Disk', ...model.disk, format: (v: number) => bytesToString(v) },
    ];
    const minutes = Math.floor(model.uptime / 60000);
    const card = 'min-w-0 rounded-2xl border border-border bg-card p-4';

    return (
        <dl className={cn('grid grid-cols-2 gap-3 lg:grid-cols-4', className)}>
            {meters.map(({ label, value, limit, alarm, format }) => (
                <div key={label} className={card}>
                    <dt className='text-sm text-muted-foreground'>{label}</dt>
                    <dd className='mt-1 truncate text-xl font-semibold tabular-nums'>{format(value)}</dd>
                    <dd className='truncate text-xs text-muted-foreground'>dari {limit ? format(limit) : 'tanpa batas'}</dd>
                    {limit > 0 && (
                        <dd className='mt-3 h-1.5 overflow-hidden rounded-full bg-muted'>
                            <div
                                className={cn('h-full', alarm === 'danger' ? 'bg-destructive' : alarm ? 'bg-warning' : 'bg-primary')}
                                style={{ width: `${Math.min(100, (value / limit) * 100)}%` }}
                            />
                        </dd>
                    )}
                </div>
            ))}
            <div className={card}>
                <dt className='text-sm text-muted-foreground'>Uptime</dt>
                <dd className='mt-1 text-xl font-semibold tabular-nums'>
                    {model.uptime ? `${Math.floor(minutes / 60)}j ${minutes % 60}m` : (model.state ?? '-')}
                </dd>
                <dd className='truncate text-xs text-muted-foreground'>{model.address}</dd>
                <dd className='mt-2 text-xs text-muted-foreground'>
                    Masuk {bytesToString(model.network.rx)}, keluar {bytesToString(model.network.tx)}
                </dd>
            </div>
        </dl>
    );
}
