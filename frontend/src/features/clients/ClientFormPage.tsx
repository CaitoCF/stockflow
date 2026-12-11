import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState, type SubmitEvent } from "react";
import { ShieldUser } from "lucide-react";
import { api } from "../../lib/api";
import { formatPhone } from "../../utils/formatPhone";
import { useConfirmation } from "../../hooks/useConfirmation";
import { useToast } from "../../components/ui/Toast";

export const ClientFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = id !== undefined;
  const { confirm, confirmationModal } = useConfirmation();
  const { notifySuccess, notifyError } = useToast();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    setForm({ name: "", email: "", phone: "" });
    if (!id) return;

    const getItem = async () => {
      try {
        const response = await api.get(`/client/${id}`);

        setForm({
          name: response.data.name,
          email: response.data.email,
          phone: formatPhone(response.data.phone ?? ""),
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
      email: form.email.trim(),
      phone: form.phone.replace(/\D/g, "") || undefined,
    };

    const confirmed = await confirm({
      message: "Deseja realmente salvar os dados deste cliente?",
      confirmText: "Salvar",
    });

    if (!confirmed) return;

    try {
      if (isEditing) {
        await api.patch(`/client/${id}`, payload);
        notifySuccess("Cliente atualizado com sucesso.");
      } else {
        const response = await api.post<{ id: number }>("/client", payload);
        notifySuccess("Cliente cadastrado com sucesso.");
        navigate(`/clientes/${response.data.id}`, { replace: true });
      }
    } catch (error) {
      console.error(error);
      notifyError("Não foi possível salvar o cliente.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-68px)] space-y-8">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Link to="/clientes" className="hover:text-blue-600">
          Clientes
        </Link>
        <span>/</span>
        <span className="text-gray-900">
          {isEditing ? "Editar Cliente" : "Novo cliente"}
        </span>
      </div>

      <div>
        <div className="flex gap-2">
          <ShieldUser size={40} className="text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">
            {isEditing ? "Editar Cliente" : "Novo cliente"}
          </h1>
        </div>
        <p className="mt-2 ml-2 text-gray-500">
          {isEditing
            ? "Altere as informações do cliente."
            : "Cadastre um novo cliente no StockFlow."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-8 py-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Informações do cliente
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Informe os dados básicos para identificação do cliente.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 p-8 md:grid-cols-2">
            <div className="md:col-span-2">
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Nome completo *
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
                placeholder="Digite o nome do cliente"
                className="h-12 w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                E-mail *
              </label>

              <input
                id="email"
                type="email"
                maxLength={150}
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
                placeholder="cliente@email.com"
                className="h-12 w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Telefone
              </label>

              <input
                id="phone"
                type="tel"
                maxLength={15}
                inputMode="numeric"
                value={form.phone}
                onChange={(event) =>
                  setForm({ ...form, phone: formatPhone(event.target.value) })
                }
                placeholder="(00) 00000-0000"
                className="h-12 w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </section>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/clientes")}
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Cancelar
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={() => navigate("/clientes/novo")}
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
