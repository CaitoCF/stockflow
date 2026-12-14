import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";
import { api } from "../../lib/api";
import { orderStatusOptions } from "./types/order.types";
import { useToast } from "../../components/ui/Toast";
import axios from "axios";

interface Order {
  id: number;
  note: string | null;
  totalPrice: number;
  status: string;
  clientId: number;
  client: Client;
  items: OrderItem[];
}

interface OrderItem {
  id: number;
  productId: number;
  product?: {
    id: number;
    name: string;
  } | null;
}

interface Client {
  id: number;
  name: string;
}

const formatCurrency = (value: number | string) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(value));
};

export const OrderPage = () => {
  const { notifySuccess, notifyError } = useToast();

  const [list, setList] = useState<Order[]>([]);
  const [search, setSearch] = useState("");

  const filteredOrderList = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return list;

    return list.filter((order) => {
      const values = [
        order.id.toString(),
        order.note ?? "",
        order.client?.name ?? "",
        order.status,
        order.totalPrice.toString(),
      ];

      const matchesOrder = values.some((value) =>
        value.toLowerCase().includes(term),
      );

      const matchesProduct = order.items?.some((item) =>
        item.product?.name?.toLowerCase().includes(term),
      );

      return matchesOrder || matchesProduct;
    });
  }, [list, search]);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Deseja realmente excluir este pedido?")) {
      return;
    }

    try {
      await api.delete(`/order/${id}`);
      setList((current) => current.filter((item) => item.id !== id));
      notifySuccess("Pedido excluído com sucesso.");
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : null;

      console.log(error);

      notifyError(
        typeof message === "string"
          ? message
          : "Não foi possível excluir o pedido.",
      );
    }
  };

  useEffect(() => {
    const getList = async () => {
      try {
        const response = await api.get("/order");
        setList(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    getList();
  }, []);

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <ShoppingCart size={40} className="text-blue-600" />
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
            {list.length}
          </h2>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">Todos os pedidos</h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredOrderList.length} registro(s) encontrado(s)
            </p>
          </div>

          <div className="relative w-full sm:max-w-sm">
            <input
              type="text"
              placeholder="Pesquisar pedidos por id, cliente, valor, status ou produtos"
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
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Obs
                </th>
                <th className="w-48 px-6 py-4 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Ações
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredOrderList.map((item) => (
                <tr key={item.id} className="transition hover:bg-gray-50">
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="text-sm text-gray-900">{item.id}</span>
                  </td>

                  <td className="max-w-sm min-w-3xs whitespace-normal break-words px-6 py-4 text-sm text-gray-600">
                    {item.client.name}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                    {item.totalPrice != null
                      ? formatCurrency(item.totalPrice)
                      : "—"}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                    {orderStatusOptions.find(
                      (status) => status.value === item.status,
                    )?.label ?? item.status}
                  </td>

                  <td className="max-w-sm min-w-3xs whitespace-normal break-words px-6 py-4 text-sm text-gray-600">
                    {item.note
                      ? item.note.length > 80
                        ? `${item.note.slice(0, 80)}...`
                        : item.note
                      : "—"}
                  </td>

                  <td className="w-48 px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        to={`/pedidos/${item.id}`}
                        className="rounded-md px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-100"
                      >
                        Editar
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="rounded-md px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredOrderList.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <div className="mb-3 flex justify-center text-gray-300">
                      <ShoppingCart size={40} />
                    </div>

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
