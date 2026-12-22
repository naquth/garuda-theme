import { Main, type ViewProps } from '@pterodactyl/sdk/theme';

export default function AuthLayout({ model, children }: ViewProps<'layout.auth'>) {
    return (
        <div className='grid min-h-dvh lg:grid-cols-2'>
            <div className='hidden flex-col justify-end bg-primary p-12 text-primary-foreground lg:flex'>
                {model.brand.logoUrl && <img src={model.brand.logoUrl} alt='' className='mb-6 h-12 w-fit' />}
                <p className='text-4xl font-semibold tracking-tight'>{model.brand.name}</p>
                <p className='mt-2'>Kelola server game kamu dari satu tempat.</p>
            </div>
            <Main className='flex min-w-0 flex-col justify-center py-10'>{children}</Main>
        </div>
    );
}
