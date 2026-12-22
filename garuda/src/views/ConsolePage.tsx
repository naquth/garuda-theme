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
            <div className='grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_19rem]'>
                <div className='flex min-w-0 flex-col gap-4'>
                    <div className='flex min-w-0 overflow-hidden rounded-2xl border border-border'>
                        <View name='server.terminal' />
                    </div>
                    <View name='server.graphs' />
                </div>
                <aside className='order-first flex min-w-0 flex-col gap-3 xl:order-last'>
                    <div className={panel}>
                        <p className='mb-3 text-sm text-muted-foreground'>{model.description || 'Kontrol server'}</p>
                        <View name='server.power' />
                    </div>
                    <View name='server.stats' className='grid-cols-2 lg:grid-cols-4 xl:grid-cols-1' />
                </aside>
            </div>
            <Slot name='server.console.after' data={model.server} />
            {model.features.map((name) => (
                <View key={name} name={name} />
            ))}
        </ServerContentBlock>
    );
}
