import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";

interface Order {
  id: number;
  note: string;
  totalPrice: number;
  clientId: string;
}

export const OrderPage = () => {
  const [order, setOrder] = useState<Order[]>([]);
  const [search, setSearch] = useState("");

  const filteredOrders = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return order;

    return order.filter(order =>
      [order.note].some(value => value.toLowerCase().includes(term))
    )
  }, [order, search]);

  const handleDelete = (id: number) => {
    if (!window.confirm('Deseja realmente excluir este pedido?')) {
      return;
    }

    setOrder(current => current.filter(order => order.id !== id));
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <ShoppingCart size={40} className="text-blue-600"/>
            <h1 className="text-2xl font-bold text-gray-900">Pedidos</h1>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie os pedidos cadastrados no sistema.
          </p>
        </div>

        <Link
          to="/pedidos/novo"
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <span className="text-lg">+</span>
          Novo Pedido
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total de pedidos</p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {order.length}
          </h2>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">Todos os pedidos</h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredOrders.length} registro(s) encontrado(s)
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <input
              type="text"
              placeholder="Pesquisar pedidos..."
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
                  Pedido
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Cliente
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Valor Total
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Ações
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="transition hover:bg-gray-50">
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                        {order.note.charAt(0).toUpperCase()}
                      </div>

                      <span className="text-sm font-medium text-gray-900">
                        {order.note}
                      </span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                    {order.clientId || "—"}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                    {order.totalPrice || "—"}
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
                        onClick={() => handleDelete(order.id)}
                        className="rounded-md px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <div className="mb-3 flex justify-center text-gray-300"><ShoppingCart size={40}/></div>

                    <p className="mt-3 font-medium text-gray-700">
                      Nenhum pedido encontrado
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      Cadastre um novo pedido para começar.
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

export default OrderPage;
