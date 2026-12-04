import { Outlet } from 'react-router';

export const AppLayout = () => {
    return (
        <div className="min-h-screen bg-gray-100">
            <header className="h-16 bg-[#1a1b1f]">
                <nav className="flex h-full items-center gap-6 px-8">
                    <a href="/" className='flex'>
                        <h1 className="text-3xl font-bold text-gray-300">Stock</h1>
                        <h1 className="text-3xl font-bold text-cyan-600">Flow</h1>
                    </a>

                    <div className='pt-2 ml-8 gap-10 flex text-lg font-medium'>
                        <a href="/clientes" className="text-gray-300">
                            Clientes
                        </a>
                        <a href="/produtos" className="text-gray-300">
                            Produtos
                        </a>
                        <a href="/unidades" className="text-gray-300">
                            Unidades
                        </a>
                        <a href="/pedidos" className="text-gray-300">
                            Pedidos
                        </a>
                    </div>
                </nav>
            </header>

            <main className="mx-auto w-full max-w-[1900px] p-6">
                <Outlet />
            </main>
        </div>
    );
};