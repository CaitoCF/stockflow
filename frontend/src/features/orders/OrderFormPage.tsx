import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useMemo, useState } from "react";
import type { SyntheticEvent } from "react";
import axios from "axios";
import { ShoppingCart, Plus, Trash2, Package } from "lucide-react";
import { SelectInput } from "../../components/ui/SelectInput";
import CurrencyInput from "react-currency-input-field";
import {
  type Client,
  type OrderStatus,
  type Product,
  type UnitOfMeasure,
  orderStatusOptions,
} from "./types/order.types";
import { api } from "../../lib/api";
import { useConfirmation } from "../../hooks/useConfirmation";
import { useToast } from "../../components/ui/Toast";

interface OrderItemForm {
  id?: number;
  orderItemId: string;
  productId: number;
  unitOfMeasureId: number;
  quantity: string;
  unitPrice: string;
  expirationDate: string;
}

interface OrderForm {
  note: string;
  orderDate: string;
  clientId: number;
  status: OrderStatus;
  items: OrderItemForm[];
}

interface OrderItemResponse {
  id: number;
  productId: number;
  unitOfMeasureId: number | null;
  unitOfMeasure?: UnitOfMeasure | null;
  quantity: number;
  unitPrice: number;
  expirationDate: string | null;
  product?: Product;
}

interface OrderResponse {
  id: number;
  note: string | null;
  orderDate: string;
  clientId?: number;
  client?: Client;
  status: OrderStatus;
  items: OrderItemResponse[];
}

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

const parseCurrency = (value: string): number => {
  if (!value.trim()) return 0;

  const normalized = value.includes(",")
    ? value.replace(/\./g, "").replace(",", ".")
    : value;

  const result = Number(normalized);

  return Number.isFinite(result) ? result : 0;
};

const getErrorMessage = (error: unknown) => {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error
      ? error.message
      : "Ocorreu um erro inesperado.";
  }

  const message = error.response?.data?.message;

  if (Array.isArray(message)) {
    return message.join(" ");
  }

  return typeof message === "string"
    ? message
    : "Não foi possível concluir a operação.";
};

const getTodayDate = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const OrderFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = id !== undefined;
  const { confirm, confirmationModal } = useConfirmation();
  const { notifySuccess } = useToast();

  const [form, setForm] = useState<OrderForm>({
    note: "",
    orderDate: "",
    clientId: 0,
    status: "pending",
    items: [createEmptyItem()],
  });

  const [clients, setClients] = useState<Client[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [units, setUnits] = useState<UnitOfMeasure[]>([]);
  const [initialItemIds, setInitialItemIds] = useState<number[]>([]);

  const [isLoadingData, setIsLoadingData] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const totalPrice = useMemo(() => {
    return form.items.reduce((total, item) => {
      const quantity = Number(item.quantity) || 0;
      const unitPrice = parseCurrency(item.unitPrice);

      return total + Number((quantity * unitPrice).toFixed(2));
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
      unitPrice: product ? Number(product.defaultPrice).toFixed(2) : "",
    });
  };

  useEffect(() => {
    setForm({
      note: "",
      orderDate: "",
      clientId: 0,
      status: "pending",
      items: [createEmptyItem()],
    });

    let active = true;

    const getData = async () => {
      setIsLoadingData(true);
      setError("");

      try {
        const [clientsResponse, productsResponse, unitsResponse] =
          await Promise.all([
            api.get<Client[]>("/client"),
            api.get<Product[]>("/product"),
            api.get<UnitOfMeasure[]>("/unit-of-measure"),
          ]);

        if (!active) return;

        setClients(clientsResponse.data);
        setProducts(productsResponse.data);
        setUnits(unitsResponse.data);

        if (!id) {
          setInitialItemIds([]);

          setForm({
            note: "",
            orderDate: getTodayDate(),
            clientId: 0,
            status: "pending",
            items: [createEmptyItem()],
          });

          return;
        }

        const response = await api.get<OrderResponse>(`/order/${id}`);

        if (!active) return;

        const order = response.data;
        const orderItems = order.items ?? [];

        setInitialItemIds(orderItems.map((item) => item.id));

        setForm({
          note: order.note ?? "",
          orderDate: order.orderDate.slice(0, 10) ?? "",
          clientId: order.clientId ?? order.client?.id ?? 0,
          status: order.status ?? "pending",
          items: orderItems.length
            ? orderItems.map((item) => ({
                id: item.id,
                orderItemId: crypto.randomUUID(),
                productId: item.productId ?? item.product?.id ?? 0,
                unitOfMeasureId:
                  item.unitOfMeasureId ?? item.unitOfMeasure?.id ?? 0,
                quantity: String(item.quantity),
                unitPrice: String(item.unitPrice),
                expirationDate: item.expirationDate?.slice(0, 10) ?? "",
              }))
            : [createEmptyItem()],
        });
      } catch (error) {
        if (active) {
          setError(getErrorMessage(error));
        }
      } finally {
        if (active) {
          setIsLoadingData(false);
        }
      }
    };

    getData();

    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    if (isSubmitting) return;

    let orderId: number | null = id ? Number(id) : null;

    try {
      if (!form.clientId) {
        throw new Error("Selecione um cliente para o pedido.");
      }

      if (!form.status) {
        throw new Error("Selecione um status para o pedido.");
      }

      if (!form.orderDate) {
        throw new Error("Informe a data do pedido.");
      }

      if (form.items.length === 0) {
        throw new Error("Adicione pelo menos um item ao pedido.");
      }

      const itemsPayload = form.items.map((item, index) => {
        const quantity = Number(item.quantity);
        const unitPrice = parseCurrency(item.unitPrice);

        if (!item.productId) {
          throw new Error(`Selecione um produto no item ${index + 1}.`);
        }

        if (!Number.isFinite(quantity) || quantity <= 0) {
          throw new Error(`Quantidade inválida no item ${index + 1}.`);
        }

        if (!item.unitPrice.trim()) {
          throw new Error(`Informe o preço do item ${index + 1}.`);
        }

        return {
          id: item.id,
          productId: item.productId,
          unitOfMeasureId: item.unitOfMeasureId || null,
          quantity,
          unitPrice,
          expirationDate: item.expirationDate || undefined,
        };
      });

      const orderPayload = {
        clientId: form.clientId,
        note: form.note.trim() || undefined,
        status: form.status,
      };

      const confirmed = await confirm({
        message: "Deseja realmente salvar os dados deste pedido?",
        confirmText: "Salvar",
      });

      if (!confirmed) return;

      setIsSubmitting(true);

      if (isEditing && id) {
        await api.patch(`/order/${id}`, orderPayload);

        const currentItemIds = new Set(
          form.items
            .map((item) => item.id)
            .filter((itemId): itemId is number => itemId !== undefined),
        );

        const removedItemIds = initialItemIds.filter(
          (itemId) => !currentItemIds.has(itemId),
        );

        for (const item of itemsPayload) {
          const payload = {
            productId: item.productId,
            unitOfMeasureId: item.unitOfMeasureId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            expirationDate: item.expirationDate,
          };

          if (item.id !== undefined) {
            await api.patch(`/order-item/${item.id}`, payload);
          } else {
            await api.post(`/order-item/${id}`, payload);
          }
        }

        for (const itemId of removedItemIds) {
          await api.delete(`/order-item/${itemId}`);
        }

        notifySuccess("Pedido atualizado com sucesso.");
      } else {
        const response = await api.post<OrderResponse>("/order", orderPayload);

        orderId = response.data.id;

        if (!orderId) {
          throw new Error("O backend não retornou o ID do pedido.");
        }

        for (const item of itemsPayload) {
          await api.post(`/order-item/${orderId}`, {
            productId: item.productId,
            unitOfMeasureId: item.unitOfMeasureId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            expirationDate: item.expirationDate,
          });
        }

        notifySuccess("Pedido cadastrado com sucesso.");
        navigate(`/pedidos/${orderId}`, { replace: true });
      }
    } catch (error) {
      const message = getErrorMessage(error);

      if (orderId !== null) {
        setError(
          isEditing
            ? `O pedido #${orderId} pode ter sido atualizado parcialmente. ${message}`
            : `O pedido #${orderId} foi criado, mas houve uma falha ao salvar seus itens. ${message}`,
        );
      } else {
        setError(message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoadingData) {
    return (
      <div className="flex min-h-[calc(100vh-68px)] items-center justify-center">
        <span className="text-sm text-gray-500">Carregando pedido...</span>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-68px)] space-y-8">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Link to="/pedidos" className="hover:text-blue-600">
          Pedidos
        </Link>
        <span>/</span>
        <span className="text-gray-900">
          {isEditing ? "Editar pedido" : "Novo pedido"}
        </span>
      </div>

      <div>
        <div className="flex items-center gap-2">
          <ShoppingCart size={36} className="text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">
            {isEditing ? "Editar pedido" : "Novo pedido"}
          </h1>
        </div>

        <p className="mt-2 text-gray-500">
          {isEditing
            ? "Altere as informações e os itens do pedido."
            : "Cadastre um novo pedido no StockFlow."}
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

          <div className="grid grid-cols-3 gap-6 p-8">
            <div className="md:col-span-3">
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

            <div>
              <label
                htmlFor="status"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Status *
              </label>

              <SelectInput
                id="status"
                value={form.status}
                required
                options={orderStatusOptions}
                onValueChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    status: value as OrderStatus,
                  }))
                }
              />
            </div>

            <div>
              <label
                htmlFor="orderDate"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Data do Pedido *
              </label>

              <div className="mt-2">
                <input
                  id="orderDate"
                  value={form.orderDate}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      orderDate: event.target.value,
                    }))
                  }
                  type="date"
                  className="h-12 w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 pr-10 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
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
                (Number(item.quantity) || 0) * parseCurrency(item.unitPrice);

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

                  <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-3">
                    <div className="md:col-span-2">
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
                        options={products.map((product) => ({
                          value: product.id,
                          label: `${product.name} (${product.unitOfMeasure?.symbol || "—"})`,
                        }))}
                        onValueChange={(value) =>
                          handleProductChange(item.orderItemId, value)
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`unit-${item.orderItemId}`}
                        className="mb-2 block text-sm font-medium text-gray-700"
                      >
                        Unidade de medida
                      </label>

                      <SelectInput
                        id={`unit-${item.orderItemId}`}
                        value={item.unitOfMeasureId || ""}
                        placeholder="Selecione"
                        options={units.map((unit) => ({
                          value: unit.id,
                          label: `${unit.name} (${unit.symbol})`,
                        }))}
                        onValueChange={(value) =>
                          updateItem(item.orderItemId, {
                            unitOfMeasureId: Number(value),
                          })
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

        {error && (
          <div
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            role="alert"
          >
            {error}
          </div>
        )}

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/pedidos")}
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Cancelar
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={() => navigate("/pedidos/novo")}
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Novo
            </button>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </form>

      {confirmationModal}
    </div>
  );
};

export default OrderFormPage;
