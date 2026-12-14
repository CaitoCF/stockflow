import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { Package } from "lucide-react";
import { api } from "../../lib/api";
import { useToast } from "../../components/ui/Toast";
import axios from "axios";

interface Product {
  id: number;
  name: string;
  defaultPrice: string;
  unitOfMeasureId: number | null;
  unitOfMeasure: UnitOfMeasure | null;
}

interface UnitOfMeasure {
  id: number;
  name: string;
  symbol: string;
}

export const ProductPage = () => {
  const { notifySuccess, notifyError } = useToast();

  const [list, setList] = useState<Product[]>([]);
  const [search, setSearch] = useState("");

  const filteredProductList = useMemo(() => {
    const term = search.trim().toLowerCase();
    
    if (!term) return list;

    return list.filter((product) =>
      [product.name, product.defaultPrice.toString(), product.unitOfMeasure?.name, product.unitOfMeasure?.symbol].some((value) =>
        value?.toLowerCase().includes(term),
      ),
    );
  }, [list, search]);

  const formatCurrency = (value: number | string) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(Number(value));
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Deseja realmente excluir este produto?")) {
      return;
    }

    try {
      await api.delete(`/product/${id}`);
      setList((current) => current.filter((item) => item.id !== id));
      notifySuccess("Produto excluído com sucesso.");
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : null;

        console.log(error)

      notifyError(
        typeof message === "string"
          ? message
          : "Não foi possível excluir o produto.",
      );
    }
  };

  useEffect(() => {
    const getList = async () => {
      try {
        const response = await api.get("/product");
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
            <Package size={40} className="text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Produtos</h1>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie os produtos cadastrados no sistema.
          </p>
        </div>

        <Link
          to="/produtos/novo"
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <span className="text-lg">+</span>
          Novo Produto
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total de produtos</p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {list.length}
          </h2>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">Todos os produtos</h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredProductList.length} registro(s) encontrado(s)
            </p>
          </div>

          <div className="relative w-full sm:max-w-sm">
            <input
              type="text"
              placeholder="Pesquisar por nome, valor ou unidade de medida"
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
                  Produto
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Valor Padrão
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Unidade de Medida
                </th>
                <th className="w-48 px-6 py-4 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Ações
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredProductList.map((item) => (
                <tr key={item.id} className="transition hover:bg-gray-50">
                  <td className="max-w-2xs min-w-3xs whitespace-normal break-words px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-900">
                        {item.name}
                      </span>
                    </div>
                  </td>

                  <td className="min-w-50 whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                    {item.defaultPrice != null
                      ? formatCurrency(item.defaultPrice)
                      : "—"}
                  </td>

                  <td className="min-w-50 whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                    {item.unitOfMeasure?.symbol || "—"}
                  </td>

                  <td className="w-48 px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        to={`/produtos/${item.id}`}
                        className="inline-block rounded-md px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-100"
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

              {filteredProductList.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <div className="mb-3 flex justify-center text-gray-300">
                      <Package size={40} />
                    </div>

                    <p className="mt-3 font-medium text-gray-700">
                      Nenhum produto encontrado
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      Cadastre um novo produto para começar.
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

export default ProductPage;
