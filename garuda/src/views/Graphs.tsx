import { AreaChart, bytesToString, ChartCard, cn } from '@pterodactyl/sdk';
import type { ViewProps } from '@pterodactyl/sdk/theme';

const one = [{ dataKey: 'value', color: 'var(--chart-1)' }];
const two = [
    { dataKey: 'tx', color: 'var(--chart-1)' },
    { dataKey: 'rx', color: 'var(--chart-2)' },
];

export default function Graphs({ model, className }: ViewProps<'server.graphs'>) {
    const { live, windowMs } = model;

    return (
        <div className={cn('grid grid-cols-1 gap-4 md:grid-cols-2', className)}>
            <ChartCard title='Beban CPU'>
                <AreaChart data={model.cpu.points} series={one} live={live} windowMs={windowMs} suggestedMax={model.cpu.limit} tickFormatter={(v) => `${v.toFixed(0)}%`} />
            </ChartCard>
            <ChartCard title='Memori'>
                <AreaChart data={model.memory.points} series={one} live={live} windowMs={windowMs} suggestedMax={model.memory.limit} tickFormatter={(v) => `${v} MiB`} />
            </ChartCard>
            <div className='min-w-0 md:col-span-2'>
                <ChartCard title='Jaringan (warna 1 keluar, warna 2 masuk)'>
                    <AreaChart data={model.network.points} series={two} live={live} windowMs={windowMs} tickFormatter={bytesToString} />
                </ChartCard>
            </div>
        </div>
    );
}
