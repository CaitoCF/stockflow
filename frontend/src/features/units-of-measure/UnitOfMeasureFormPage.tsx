import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState, type SubmitEvent } from "react";
import { Ruler } from "lucide-react";
import { api } from "../../lib/api";
import { useConfirmation } from "../../hooks/useConfirmation";
import { useToast } from "../../components/ui/Toast";

export const UnitOfMeasureFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = id !== undefined;
  const { confirm, confirmationModal } = useConfirmation();
  const { notifySuccess, notifyError } = useToast();

  const [form, setForm] = useState({
    name: "",
    code: "",
    symbol: "",
  });

  useEffect(() => {
    setForm({ name: "", code: "", symbol: "" });
    if (!id) return;

    const getItem = async () => {
      try {
        const response = await api.get(`/unit-of-measure/${id}`);

        setForm({
          name: response.data.name,
          code: response.data.code,
          symbol: response.data.symbol,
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
      symbol: form.symbol.trim(),
      code: form.code.trim(),
    };

    const confirmed = await confirm({
      message: "Deseja realmente salvar os dados desta unidade de medida?",
      confirmText: "Salvar",
    });

    if (!confirmed) return;

    try {
      if (isEditing) {
        await api.patch(`/unit-of-measure/${id}`, payload);
        notifySuccess("Unidade de medida atualizada com sucesso.");
      } else {
        const response = await api.post<{ id: number }>(
          "/unit-of-measure",
          payload,
        );
        notifySuccess("Unidade de medida cadastrada com sucesso.");
        navigate(`/unidades/${response.data.id}`, { replace: true });
      }
    } catch (error) {
      console.error(error);
      notifyError("Não foi possível salvar a unidade de medida.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-68px)] space-y-8">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Link to="/unidades" className="hover:text-blue-600">
          Unidades de Medida
        </Link>
        <span>/</span>
        <span className="text-gray-900">Nova unidade de medida</span>
      </div>

      <div>
        <div className="flex gap-2">
          <Ruler size={40} className="text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">
            {isEditing ? "Editar unidade de medida" : "Nova unidade de medida"}
          </h1>
        </div>
        <p className="mt-2 ml-2 text-gray-500">
          {isEditing
            ? "Altere as informações da unidade de medida."
            : "Cadastre uma nova unidade de medida no StockFlow."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-8 py-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Informações da unidade de medida
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Informe os dados básicos para identificação da unidade.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 p-8 md:grid-cols-2">
            <div className="">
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
                placeholder="Digite o nome da unidade de medida"
                className="h-12 w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="symbol"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Símbolo
              </label>

              <input
                id="symbol"
                type="text"
                maxLength={20}
                value={form.symbol}
                onChange={(event) =>
                  setForm({ ...form, symbol: event.target.value })
                }
                placeholder="Kg"
                className="h-12 w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="code"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Código
              </label>

              <input
                id="code"
                type="text"
                maxLength={100}
                value={form.code}
                onChange={(event) =>
                  setForm({ ...form, code: event.target.value })
                }
                placeholder="Digite o código da unidade de medida"
                className="h-12 w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </section>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/unidades")}
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Cancelar
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={() => navigate("/unidades/novo")}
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
