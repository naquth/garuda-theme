import { Slot, type ViewProps } from '@pterodactyl/sdk/theme';

const gib = (bytes: number) => `${(bytes / 1024 ** 3).toFixed(1)} GiB`;

export default function ServerCard({ model, server }: ViewProps<'dashboard.serverCard'>) {
    const { state } = model;
    const metrics =
        state.kind === 'ready'
            ? [
                  ['CPU', `${state.cpu.value.toFixed(0)}%`],
                  ['Memori', gib(state.memory.value)],
                  ['Disk', gib(state.disk.value)],
              ]
            : [];

    return (
        <div className='flex flex-col gap-5'>
            <div className='flex items-start gap-3'>
                <div className='min-w-0 flex-1'>
                    <p className='truncate text-lg font-semibold'>{model.name}</p>
                    <p className='truncate text-sm text-muted-foreground'>{model.address ?? model.description}</p>
                    <Slot name='dashboard.serverRow.name.after' data={server} />
                </div>
                <span className='rounded-full bg-primary/10 px-2.5 py-1 text-xs'>
                    {state.kind === 'ready' ? state.power : state.kind === 'loading' ? 'memuat' : state.reason}
                </span>
            </div>
            <dl className='grid grid-cols-3 gap-2'>
                {metrics.map(([label, value]) => (
                    <div key={label}>
                        <dt className='text-xs text-muted-foreground'>{label}</dt>
                        <dd className='text-sm font-medium tabular-nums'>{value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
