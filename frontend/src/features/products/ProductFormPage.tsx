import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState, type SubmitEvent } from "react";
import { ShieldUser } from "lucide-react";
import CurrencyInput from "react-currency-input-field";
import { SelectInput } from "../../components/ui/SelectInput";
import { api } from "../../lib/api";
import type { UnitOfMeasure } from "../orders/types/order.types";
import { useConfirmation } from "../../hooks/useConfirmation";
import { useToast } from "../../components/ui/Toast";

export const ProductFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = id !== undefined;
  const { confirm, confirmationModal } = useConfirmation();
  const { notifySuccess, notifyError } = useToast();

  const [form, setForm] = useState({
    name: "",
    defaultPrice: "",
    unitOfMeasureId: 0,
  });
  const [units, setUnits] = useState<UnitOfMeasure[]>([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await api.get<UnitOfMeasure[]>("/unit-of-measure");

        setUnits(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    getData();
  }, []);

  useEffect(() => {
    setForm({ name: "", defaultPrice: "", unitOfMeasureId: 0 });
    if (!id) return;

    const getItem = async () => {
      try {
        const response = await api.get(`/product/${id}`);

        setForm({
          name: response.data.name,
          defaultPrice: String(response.data.defaultPrice ?? ""),
          unitOfMeasureId: response.data.unitOfMeasureId,
        });
      } catch (error) {
        console.log(error);
      }
    };

    getItem();
  }, [id]);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = {
      name: form.name.trim(),
      defaultPrice: form.defaultPrice
        ? Number(form.defaultPrice.replace(/\./g, "").replace(",", "."))
        : undefined,
      unitOfMeasureId: form.unitOfMeasureId || null,
    };

    const confirmed = await confirm({
      message: "Deseja realmente salvar os dados deste produto?",
      confirmText: "Salvar",
    });

    if (!confirmed) return;

    try {
      if (isEditing) {
        await api.patch(`/product/${id}`, payload);
        notifySuccess("Produto atualizado com sucesso.");
      } else {
        const response = await api.post<{ id: number }>("/product", payload);
        notifySuccess("Produto cadastrado com sucesso.");
        navigate(`/produtos/${response.data.id}`, { replace: true });
      }
    } catch (error) {
      console.error(error);
      notifyError("Não foi possível salvar o produto.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-68px)] space-y-8">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Link to="/produtos" className="hover:text-blue-600">
          Produtos
        </Link>
        <span>/</span>
        <span className="text-gray-900">
          {isEditing ? "Editar produto" : "Novo produto"}
        </span>
      </div>

      <div>
        <div className="flex gap-2">
          <ShieldUser size={40} className="text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">
            {isEditing ? "Editar produto" : "Novo produto"}
          </h1>
        </div>
        <p className="mt-2 ml-2 text-gray-500">
          {isEditing
            ? "Altere as informações do produto."
            : "Cadastre um novo produto no StockFlow."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-8 py-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Informações do produto
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Informe os dados básicos para identificação do produto.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 p-8 md:grid-cols-2">
            <div className="md:col-span-2">
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Nome *
              </label>

              <input
                id="name"
                type="text"
                required
                maxLength={120}
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                placeholder="Digite o nome do produto"
                className="h-12 w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="defaultPrice"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Preço Padrão
              </label>

              <CurrencyInput
                id="defaultPrice"
                name="defaultPrice"
                placeholder="R$ 0,00"
                value={form.defaultPrice}
                decimalsLimit={2}
                intlConfig={{
                  locale: "pt-BR",
                  currency: "BRL",
                }}
                onValueChange={(value) =>
                  setForm({ ...form, defaultPrice: value ?? "" })
                }
                className="h-12 w-full rounded-lg border border-gray-300 bg-white px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="unitOfMeasure"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Unidade de Medida
              </label>

              <SelectInput
                id="unitOfMeasureId"
                value={form.unitOfMeasureId || ""}
                placeholder="Selecione uma unidade de medida"
                options={units.map((unit) => ({
                  value: unit.id,
                  label: `${unit.name} (${unit.symbol ?? ""})`,
                }))}
                onValueChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    unitOfMeasureId: Number(value),
                  }))
                }
              />
            </div>
          </div>
        </section>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/produtos")}
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Cancelar
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={() => navigate("/produtos/novo")}
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Novo
            </button>
          )}

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Salvar
          </button>
        </div>
      </form>

      {confirmationModal}
    </div>
  );
};
