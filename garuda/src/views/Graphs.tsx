import { AreaChart, bytesToString, ChartCard, cn } from '@pterodactyl/sdk';
import type { ViewProps } from '@pterodactyl/sdk/theme';

const one = [{ dataKey: 'value', color: 'var(--chart-1)' }];
const two = [
    { dataKey: 'tx', color: 'var(--chart-1)' },
    { dataKey: 'rx', color: 'var(--chart-2)' },
];

export default function Graphs({ model, className }: ViewProps<'server.graphs'>) {
    const { live, windowMs } = model;
    const cpu = model.cpu.points.at(-1)?.value ?? 0;
    const memory = model.memory.points.at(-1)?.value ?? 0;

    return (
        <div className={cn('grid grid-cols-2 gap-3', className)}>
            <ChartCard title={`CPU ${cpu.toFixed(1)}%`}>
                <AreaChart data={model.cpu.points} series={one} live={live} windowMs={windowMs} suggestedMax={model.cpu.limit} tickFormatter={(v) => `${v.toFixed(0)}%`} />
            </ChartCard>
            <ChartCard title={`RAM ${memory.toFixed(0)} MiB`}>
                <AreaChart data={model.memory.points} series={one} live={live} windowMs={windowMs} suggestedMax={model.memory.limit} tickFormatter={(v) => `${v} MiB`} />
            </ChartCard>
            <div className='min-w-0 col-span-2'>
                <ChartCard title='Jaringan'>
                    <AreaChart data={model.network.points} series={two} live={live} windowMs={windowMs} tickFormatter={bytesToString} />
                </ChartCard>
            </div>
        </div>
    );
}
