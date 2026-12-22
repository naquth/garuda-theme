import { Alert, ServerContentBlock } from '@pterodactyl/sdk';
import { Slot, View, type ViewProps } from '@pterodactyl/sdk/theme';

const notices = {
    maintenance: 'Node server ini sedang dalam perawatan.',
    installing: 'Server ini sedang diinstal.',
    transferring: 'Server ini sedang dipindahkan ke node lain.',
};
const panel = 'rounded-2xl border border-border bg-card p-4';

export default function ConsolePage({ model, active, className }: ViewProps<'page.server.console'>) {
    return (
        <ServerContentBlock title={active ? 'Console' : undefined} className={className}>
            {model.notice && (
                <Alert type='warning' className='mb-4'>
                    {notices[model.notice]}
                </Alert>
            )}
            <Slot name='server.console.before' data={model.server} />
            <div className='flex flex-col gap-4'>
                <header className={`${panel} flex flex-wrap items-center justify-between gap-4`}>
                    <div className='min-w-0 flex-1'>
                        <h1 className='truncate text-2xl font-semibold tracking-tight'>{model.name}</h1>
                        <p className='truncate text-sm text-muted-foreground'>{model.description}</p>
                    </div>
                    <div className='w-full sm:w-72'>
                        <View name='server.power' />
                    </div>
                </header>
                <View name='server.stats' className='grid grid-cols-2 gap-3 lg:grid-cols-4' />
                <div className='flex min-w-0'>
                    <View name='server.terminal' />
                </div>
                <View name='server.graphs' />
            </div>
            <Slot name='server.console.after' data={model.server} />
            {model.features.map((name) => (
                <View key={name} name={name} />
            ))}
        </ServerContentBlock>
    );
}
