import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { ShieldUser } from "lucide-react";
import CurrencyInput from "react-currency-input-field";
import { SelectInput } from "../../components/ui/SelectInput";

export const CreateProductPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    defaultPrice: "",
    unitOfMeasureId: 0,
  });

  const units = [
    { id: 1, name: "Miligrama", symbol: "mg" },
    { id: 2, name: "Grama", symbol: "g" },
    { id: 3, name: "Kilograma", symbol: "kg" },
    { id: 4, name: "Mililitro", symbol: "ml" },
    { id: 5, name: "Litro", symbol: "l" },
  ];

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(form);
  };

  return (
    <div className="min-h-[calc(100vh-68px)] space-y-8">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Link to="/produtos" className="hover:text-blue-600">
          Produtos
        </Link>
        <span>/</span>
        <span className="text-gray-900">Novo produto</span>
      </div>

      <div>
        <div className="flex gap-2">
          <ShieldUser size={40} className="text-blue-600"/>
          <h1 className="text-3xl font-bold text-gray-900">Novo produto</h1>
        </div>
        <p className="mt-2 ml-2 text-gray-500">
          Cadastre um novo produto no StockFlow.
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
                Unidade de Medida *
              </label>

              <SelectInput
                id="unitOfMeasureId"
                value={form.unitOfMeasureId || ""}
                placeholder="Selecione uma unidade de medida"
                required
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

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Salvar
          </button>
        </div>
      </form>
    </div>
  );
};
