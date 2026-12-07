import { Outlet, Link } from "react-router";
import { LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export const AppLayout = () => {
  const { signOut } = useAuth();
  
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="h-16 bg-[#1a1b1f]">
        <nav className="flex h-full items-center gap-6 px-8">
          <Link to="/" className="flex">
            <h1 className="text-3xl font-bold text-gray-300">Stock</h1>
            <h1 className="text-3xl font-bold text-cyan-600">Flow</h1>
          </Link>

          <div className="flex gap-10 ml-8 text-lg font-medium">
            <Link to="/" className="rounded-lg px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white">
              Início
            </Link>

            <Link to="/clientes" className="rounded-lg px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white">
              Clientes
            </Link>

            <Link to="/produtos" className="rounded-lg px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white">
              Produtos
            </Link>

            <Link to="/unidades" className="rounded-lg px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white">
              Unidades
            </Link>

            <Link to="/pedidos" className="rounded-lg px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white">
              Pedidos
            </Link>

          </div>
          <button
            type="button"
            onClick={signOut}
            className="ml-auto flex items-center gap-2 rounded-lg px-4 py-2 text-gray-300 transition hover:bg-gray-700 hover:text-white font-medium"
          >
            <LogOut size={18} />
            Sair
          </button>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-[1900px] p-6">
        <Outlet />
      </main>
    </div>
  );
};
