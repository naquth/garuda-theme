import { Slot, type ViewProps } from '@pterodactyl/sdk/theme';

const gib = (bytes: number) => `${(bytes / 1024 ** 3).toFixed(1)} GiB`;

export default function ServerCard({ model, server }: ViewProps<'dashboard.serverCard'>) {
    const { state } = model;
    // Perlu perhatian: tidak tersedia, mati, atau ada metrik yang memicu alarm.
    const alert =
        state.kind === 'unavailable' ||
        (state.kind === 'ready' &&
            (state.power === 'offline' || state.power === 'stopped' || state.cpu.alarm || state.memory.alarm || state.disk.alarm));
    const group = state.kind === 'loading' ? 'loading' : alert ? 'alert' : 'ok';
    const metrics =
        state.kind === 'ready'
            ? ([
                  ['CPU', `${state.cpu.value.toFixed(0)}%`, state.cpu.alarm],
                  ['RAM', gib(state.memory.value), state.memory.alarm],
                  ['Disk', gib(state.disk.value), state.disk.alarm],
              ] as const)
            : [];

    return (
        <div data-group={group} className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2'>
            <div className='min-w-0 flex-1 basis-40'>
                <p className='truncate font-semibold'>{model.name}</p>
                <p className='truncate text-xs text-muted-foreground'>{model.address ?? model.description}</p>
                <Slot name='dashboard.serverRow.name.after' data={server} />
            </div>
            <div className='flex flex-wrap items-center gap-x-3 gap-y-1 text-xs'>
                {metrics.map(([label, value, alarm]) => (
                    <span key={label} className={alarm ? 'font-medium text-warning tabular-nums' : 'tabular-nums'}>
                        <span className='text-muted-foreground'>{label}</span> {value}
                    </span>
                ))}
                <span className='rounded-full bg-primary/10 px-2.5 py-1'>
                    {state.kind === 'ready' ? state.power : state.kind === 'loading' ? 'memuat' : state.reason}
                </span>
            </div>
        </div>
    );
}
