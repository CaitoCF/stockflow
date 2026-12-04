import { Link, useNavigate } from "react-router";
import { useMemo, useState } from "react";
import type { SyntheticEvent } from "react";
import {
  ShoppingCart,
  Plus,
  Trash2,
  Package,
} from "lucide-react";
import { SelectInput } from "../../components/ui/SelectInput";
import CurrencyInput from "react-currency-input-field";

interface OrderItemForm {
  orderItemId: string;
  productId: number;
  unitOfMeasureId: number;
  quantity: string;
  unitPrice: string;
  expirationDate: string;
}

interface OrderForm {
  note: string;
  clientId: number;
  items: OrderItemForm[];
}

const clients = [
  { id: 1, name: "João Silva" },
  { id: 2, name: "Maria Santos" },
  { id: 3, name: "Pedro Oliveira" },
];

const units = [
  { id: 1, name: "Quilograma", symbol: "kg" },
  { id: 2, name: "Grama", symbol: "g" },
  { id: 3, name: "Litro", symbol: "L" },
  { id: 4, name: "Mililitro", symbol: "ml" },
];

const products = [
  { id: 1, name: "Abacate", defaultPrice: 5.5, unitOfMeasureId: 1 },
  { id: 2, name: "Maçã", defaultPrice: 8.9, unitOfMeasureId: 1 },
  { id: 3, name: "Leite integral", defaultPrice: 5.2, unitOfMeasureId: 3 },
  { id: 4, name: "Açúcar", defaultPrice: 4.75, unitOfMeasureId: 1 },
  { id: 5, name: "Arroz", defaultPrice: 6.9, unitOfMeasureId: 1 },
];

const createEmptyItem = (): OrderItemForm => ({
  orderItemId: crypto.randomUUID(),
  productId: 0,
  unitOfMeasureId: 0,
  quantity: "1",
  unitPrice: "",
  expirationDate: "",
});

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

export const CreateOrderPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<OrderForm>({
    note: "",
    clientId: 0,
    items: [createEmptyItem()],
  });

  const totalPrice = useMemo(() => {
    return form.items.reduce((total, item) => {
      const quantity = Number(item.quantity) || 0;
      const unitPrice = Number(item.unitPrice) || 0;

      return total + quantity * unitPrice;
    }, 0);
  }, [form.items]);

  const addItem = () => {
    setForm((prev) => ({
      ...prev,
      items: [...prev.items, createEmptyItem()],
    }));
  };

  const removeItem = (orderItemId: string) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.orderItemId !== orderItemId),
    }));
  };

  const updateItem = (orderItemId: string, data: Partial<OrderItemForm>) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.orderItemId === orderItemId ? { ...item, ...data } : item,
      ),
    }));
  };

  const handleProductChange = (orderItemId: string, value: string) => {
    const productId = Number(value);
    const product = products.find((item) => item.id === productId);

    updateItem(orderItemId, {
      productId,
      unitOfMeasureId: product?.unitOfMeasureId ?? 0,
      unitPrice: product ? product.defaultPrice.toFixed(2) : "",
    });
  };

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = {
      clientId: form.clientId,
      note: form.note.trim(),
      totalPrice: Number(totalPrice.toFixed(2)),
      items: form.items.map((item) => ({
        productId: item.productId,
        quantity: Number(item.quantity),
        unitPrice: Number(item.unitPrice),
        expirationDate: item.expirationDate || undefined,
      })),
    };

    console.log(payload);
  };

  return (
    <div className="min-h-[calc(100vh-68px)] space-y-8">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Link to="/pedidos" className="hover:text-blue-600">
          Pedidos
        </Link>
        <span>/</span>
        <span className="text-gray-900">Novo pedido</span>
      </div>

      <div>
        <div className="flex items-center gap-2">
          <ShoppingCart size={36} className="text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">Novo pedido</h1>
        </div>

        <p className="mt-2 text-gray-500">
          Cadastre um novo pedido no StockFlow.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-8 py-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Informações do pedido
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Informe os dados básicos para identificação do pedido.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 p-8 md:grid-cols-2">
            <div className="md:col-span-2">
              <label
                htmlFor="note"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Observações
              </label>

              <input
                id="note"
                type="text"
                maxLength={255}
                value={form.note}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    note: event.target.value,
                  }))
                }
                placeholder="Adicione observações ao pedido"
                className="h-12 w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="clientId"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Cliente *
              </label>

              <SelectInput
                id="clientId"
                value={form.clientId || ""}
                placeholder="Selecione um cliente"
                required
                options={clients.map((client) => ({
                  value: client.id,
                  label: client.name,
                }))}
                onValueChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    clientId: Number(value),
                  }))
                }
              />
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-gray-200 px-8 py-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Itens do pedido
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Adicione os produtos e informe suas quantidades e valores.
              </p>
            </div>

            <button
              type="button"
              onClick={addItem}
              className="flex items-center justify-center gap-2 rounded-lg border border-blue-600 px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              <Plus size={18} />
              Adicionar item
            </button>
          </div>

          <div className="space-y-5 p-6">
            {form.items.map((item, index) => {
              const selectedUnit = units.find(
                (unit) => unit.id === item.unitOfMeasureId,
              );

              const subtotal =
                (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0);

              return (
                <div
                  key={item.orderItemId}
                  className="overflow-hidden rounded-xl border border-gray-200"
                >
                  <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-5 py-3">
                    <div className="flex items-center gap-2">
                      <Package size={18} className="text-blue-600" />
                      <span className="text-sm font-semibold text-gray-700">
                        Item {index + 1}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.orderItemId)}
                      disabled={form.items.length === 1}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                      title="Remover item"
                    >
                      <Trash2 size={16} />
                      Remover
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-5 p-5 grid-cols-3">
                    <div className="col-span-3">
                      <label
                        htmlFor={`product-${item.orderItemId}`}
                        className="mb-2 block text-sm font-medium text-gray-700"
                      >
                        Produto *
                      </label>

                      <SelectInput
                        id={`product-${item.orderItemId}`}
                        value={item.productId || ""}
                        placeholder="Selecione um produto"
                        required
                        options={products.map((product) => {
                          const unit = units.find(
                            (unit) => unit.id === product.unitOfMeasureId,
                          );

                          return {
                            value: product.id,
                            label: `${product.name} (${unit?.symbol ?? ""})`,
                          };
                        })}
                        onValueChange={(value) =>
                          handleProductChange(item.orderItemId, value)
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`quantity-${item.orderItemId}`}
                        className="mb-2 block text-sm font-medium text-gray-700"
                      >
                        Quantidade{" "}
                        {selectedUnit ? `(${selectedUnit.symbol})` : ""} *
                      </label>

                      <input
                        id={`quantity-${item.orderItemId}`}
                        type="number"
                        min="0.001"
                        step="any"
                        required
                        value={item.quantity}
                        onChange={(event) =>
                          updateItem(item.orderItemId, {
                            quantity: event.target.value,
                          })
                        }
                        placeholder="Quantidade"
                        className="h-12 w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`price-${item.orderItemId}`}
                        className="mb-2 block text-sm font-medium text-gray-700"
                      >
                        Preço unitário *
                      </label>

                      <CurrencyInput
                        id={`price-${item.orderItemId}`}
                        name={`price-${item.orderItemId}`}
                        placeholder="R$ 0,00"
                        value={item.unitPrice}
                        decimalsLimit={2}
                        allowNegativeValue={false}
                        intlConfig={{
                          locale: "pt-BR",
                          currency: "BRL",
                        }}
                        onValueChange={(value) =>
                          updateItem(item.orderItemId, {
                            unitPrice: value ?? "",
                          })
                        }
                        className="h-12 w-full rounded-lg border border-gray-300 bg-white px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`expiration-${item.orderItemId}`}
                        className="mb-2 block text-sm font-medium text-gray-700"
                      >
                        Data de validade
                      </label>

                      <input
                        id={`expiration-${item.orderItemId}`}
                        type="date"
                        value={item.expirationDate}
                        onChange={(event) =>
                          updateItem(item.orderItemId, {
                            expirationDate: event.target.value,
                          })
                        }
                        className="h-12 w-full rounded-lg border border-gray-300 bg-white px-4 pr-10 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end border-t border-gray-100 bg-gray-50 px-5 py-3">
                    <div className="text-sm">
                      <span className="mr-3 text-gray-500">
                        Subtotal do item
                      </span>

                      <span className="font-semibold text-gray-900">
                        {formatCurrency(subtotal)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end border-t border-gray-200 px-8 py-5">
            <div className="text-right">
              <p className="text-sm text-gray-500">Total do pedido</p>

              <p className="mt-1 text-2xl font-bold text-gray-900">
                {formatCurrency(totalPrice)}
              </p>
            </div>
          </div>
        </section>

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/pedidos")}
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Salvar pedido
          </button>
        </div>
      </form>
    </div>
  );
};
