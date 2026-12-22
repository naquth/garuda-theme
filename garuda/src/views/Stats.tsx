import { bytesToString, cn } from '@pterodactyl/sdk';
import type { ViewProps } from '@pterodactyl/sdk/theme';

/** Hanya info yang tidak ada di grafik, supaya CPU dan memori tidak tampil dua kali. */
export default function Stats({ model, className }: ViewProps<'server.stats'>) {
    const minutes = Math.floor(model.uptime / 60000);
    const items = [
        ['Alamat', model.address ?? '-'],
        ['Uptime', model.uptime ? `${Math.floor(minutes / 60)}j ${minutes % 60}m` : '-'],
        ['Disk', `${bytesToString(model.disk.value)} / ${model.disk.limit ? bytesToString(model.disk.limit) : '∞'}`],
    ] as const;

    return (
        <dl className={cn('flex flex-wrap gap-x-8 gap-y-2 px-1 text-sm', className)}>
            {items.map(([label, value]) => (
                <div key={label} className='flex min-w-0 gap-2'>
                    <dt className='text-muted-foreground'>{label}</dt>
                    <dd className='truncate font-medium tabular-nums'>{value}</dd>
                </div>
            ))}
        </dl>
    );
}
