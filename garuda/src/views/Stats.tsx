import { bytesToString, cn } from '@pterodactyl/sdk';
import type { ViewProps } from '@pterodactyl/sdk/theme';

function Ring({ label, text, value, limit, alarm }: { label: string; text: string; value: number; limit: number; alarm: string | null }) {
    const used = limit ? Math.min(100, (value / limit) * 100) : 0;
    const color = alarm === 'danger' ? 'text-destructive' : alarm ? 'text-warning' : 'text-primary';

    return (
        <div className='flex min-w-0 flex-col items-center text-center'>
            <svg viewBox='0 0 36 36' className='w-full max-w-24' aria-hidden>
                <circle cx='18' cy='18' r='15' fill='none' stroke='var(--border)' strokeWidth='3' />
                {used > 0 && (
                    <circle cx='18' cy='18' r='15' fill='none' stroke='currentColor' strokeWidth='3' strokeLinecap='round' pathLength='100' strokeDasharray={`${used} 100`} transform='rotate(-90 18 18)' className={color} />
                )}
                <text x='18' y='20' textAnchor='middle' fontSize='6.5' fill='var(--muted-foreground)'>{limit ? `${used.toFixed(0)}%` : '∞'}</text>
            </svg>
            <p className='mt-2 w-full truncate font-semibold tabular-nums'>{text}</p>
            <p className='text-xs text-muted-foreground'>{label}</p>
        </div>
    );
}

export default function Stats({ model, className }: ViewProps<'server.stats'>) {
    const { cpu, memory, disk, network } = model;

    if (className?.includes('monitor')) {
        return (
            <section aria-label='Monitor' className='rounded-2xl border border-border bg-card p-4'>
                <div className='grid grid-cols-3 gap-3'>
                    <Ring label='CPU' text={`${cpu.value.toFixed(1)}%`} {...cpu} />
                    <Ring label='Memori' text={bytesToString(memory.value)} {...memory} />
                    <Ring label='Disk' text={bytesToString(disk.value)} {...disk} />
                </div>
                <div className='mt-4 flex flex-wrap justify-between gap-2 border-t border-border pt-3 text-sm text-muted-foreground'>
                    <p>Jaringan (total)</p>
                    <p className='tabular-nums'>↓ {bytesToString(network.rx)} &nbsp; ↑ {bytesToString(network.tx)}</p>
                </div>
            </section>
        );
    }

    const minutes = Math.floor(model.uptime / 60000);

    return (
        <dl className='flex flex-wrap gap-x-6 gap-y-1 px-1 text-sm'>
            {[
                ['Alamat', model.address ?? '-'],
                ['Uptime', model.uptime ? `${Math.floor(minutes / 60)}j ${minutes % 60}m` : '-'],
            ].map(([label, value]) => (
                <div key={label} className={cn('flex min-w-0 gap-2')}>
                    <dt className='text-muted-foreground'>{label}</dt>
                    <dd className='truncate font-medium tabular-nums'>{value}</dd>
                </div>
            ))}
        </dl>
    );
}
