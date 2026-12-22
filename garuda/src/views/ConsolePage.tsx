import { Alert, ServerContentBlock } from '@pterodactyl/sdk';
import { Slot, View, type ViewProps } from '@pterodactyl/sdk/theme';

const notices = {
    maintenance: 'Node server ini sedang dalam perawatan.',
    installing: 'Server ini sedang diinstal.',
    transferring: 'Server ini sedang dipindahkan ke node lain.',
};

export default function ConsolePage({ model, active, className }: ViewProps<'page.server.console'>) {
    return (
        <ServerContentBlock title={active ? 'Console' : undefined} className={className}>
            {model.notice && (
                <Alert type='warning' className='mb-4'>
                    {notices[model.notice]}
                </Alert>
            )}
            <Slot name='server.console.before' data={model.server} />
            <div className='flex min-w-0 flex-col gap-3'>
                <View name='server.stats' />
                <div className='flex min-w-0 overflow-hidden rounded-2xl border border-border'>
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
