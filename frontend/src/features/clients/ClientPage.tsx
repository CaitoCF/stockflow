import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ShieldUser } from "lucide-react";

interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  orderCount: number;
}

export const ClientPage = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [search, setSearch] = useState("");

  const filteredClients = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return clients;

    return clients.filter(client =>
      [client.name, client.email, client.phone].some(value => value.toLowerCase().includes(term))
    )
  }, [clients, search]);

  const handleDelete = (id: number) => {
    if (!window.confirm('Deseja realmente excluir este cliente?')) {
      return;
    }

    setClients(current => current.filter(client => client.id !== id));
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <ShieldUser size={40} className="text-blue-600"/>
            <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie os clientes cadastrados no sistema.
          </p>
        </div>

        <Link
          to="/clientes/novo"
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <span className="text-lg">+</span>
          Novo cliente
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total de clientes</p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {clients.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Clientes com pedidos</p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {clients.filter((client) => client.orderCount).length}
          </h2>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">Todos os clientes</h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredClients.length} registro(s) encontrado(s)
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <input
              type="text"
              placeholder="Pesquisar clientes..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="h-11 w-full rounded-lg border border-gray-300 bg-gray-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Cliente
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  E-mail
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Telefone
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Ações
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredClients.map((client) => (
                <tr key={client.id} className="transition hover:bg-gray-50">
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                        {client.name.charAt(0).toUpperCase()}
                      </div>

                      <span className="text-sm font-medium text-gray-900">
                        {client.name}
                      </span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                    {client.email || "—"}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                    {client.phone || "—"}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {return;} }
                        className="rounded-md px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(client.id)}
                        className="rounded-md px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredClients.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <div className="mb-3 flex justify-center text-gray-300"><ShieldUser size={40}/></div>

                    <p className="mt-3 font-medium text-gray-700">
                      Nenhum cliente encontrado
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      Cadastre um novo cliente para começar.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ClientPage;
