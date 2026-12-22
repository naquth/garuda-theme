import { bytesToString, cn } from '@pterodactyl/sdk';
import type { ViewProps } from '@pterodactyl/sdk/theme';

function Spark({ values, max, color }: { values: number[]; max: number; color: string }) {
    const data = values.length > 1 ? values : [0, 0];
    const top = Math.max(max, ...data, 1);
    const line = data.map((v, i) => `${(i / (data.length - 1)) * 100},${38 - (v / top) * 34}`).join(' ');

    return (
        <svg viewBox='0 0 100 40' preserveAspectRatio='none' className='h-14 w-full' aria-hidden style={{ color }}>
            <polygon points={`0,40 ${line} 100,40`} fill='currentColor' opacity='0.12' />
            <polyline points={line} fill='none' stroke='currentColor' strokeWidth='2' vectorEffect='non-scaling-stroke' />
        </svg>
    );
}

export default function Graphs({ model, className }: ViewProps<'server.graphs'>) {
    const net = model.network.points;
    const meters = [
        { label: 'CPU', data: model.cpu, format: (v: number) => `${v.toFixed(1)}%` },
        { label: 'Memori', data: model.memory, format: (v: number) => `${v.toFixed(0)} MiB` },
    ];

    return (
        <section aria-label='Monitor' className={cn('overflow-hidden rounded-2xl border border-border bg-card', className)}>
            <div className='grid grid-cols-2 divide-x divide-border'>
                {meters.map(({ label, data, format }) => {
                    const values = data.points.map((p) => p.value ?? 0);
                    const now = values.at(-1) ?? 0;

                    return (
                        <div key={label} className='min-w-0'>
                            <div className='p-4 pb-2'>
                                <p className='text-xs text-muted-foreground'>{label}</p>
                                <p className='truncate text-2xl font-semibold tabular-nums'>{format(now)}</p>
                                <p className='truncate text-xs text-muted-foreground'>
                                    {data.limit ? `${((now / data.limit) * 100).toFixed(0)}% dari ${format(data.limit)}` : 'tanpa batas'}
                                </p>
                            </div>
                            <Spark values={values} max={data.limit} color='var(--chart-1)' />
                        </div>
                    );
                })}
            </div>
            <div className='border-t border-border'>
                <div className='flex flex-wrap items-baseline justify-between gap-2 p-4 pb-2 text-sm tabular-nums'>
                    <p className='text-xs text-muted-foreground'>Jaringan</p>
                    <p>
                        <span className='text-chart-2'>↓ {bytesToString(net.at(-1)?.rx ?? 0)}</span>
                        <span className='ml-4 text-chart-1'>↑ {bytesToString(net.at(-1)?.tx ?? 0)}</span>
                    </p>
                </div>
                <div className='grid'>
                    <div className='col-start-1 row-start-1'>
                        <Spark values={net.map((p) => p.rx ?? 0)} max={Math.max(0, ...net.map((p) => p.tx ?? 0))} color='var(--chart-2)' />
                    </div>
                    <div className='col-start-1 row-start-1'>
                        <Spark values={net.map((p) => p.tx ?? 0)} max={Math.max(0, ...net.map((p) => p.rx ?? 0))} color='var(--chart-1)' />
                    </div>
                </div>
            </div>
        </section>
    );
}
