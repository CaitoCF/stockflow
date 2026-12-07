import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState, type SubmitEvent } from "react";
import { ShieldUser } from "lucide-react";
import { api } from "../../lib/api";

export const ClientFormPage = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const isEditing = id !== undefined;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);

    if (digits.length <= 2) {
      return digits ? `(${digits}` : "";
    }

    const ddd = digits.slice(0, 2);
    const number = digits.slice(2);
    const isMobile = digits.length > 10 || digits[2] === "9";
    const firstPartLength = isMobile ? 5 : 4;

    if (number.length <= firstPartLength) {
      return `(${ddd}) ${number}`;
    }

    return `(${ddd}) ${number.slice(0, firstPartLength)}-${number.slice(firstPartLength)}`;
  };

  useEffect(() => {
    if (!id) return;

    const getItem = async () => {
      try {
        const response = await api.get(`/client/${id}`);

        setForm({
          name: response.data.name,
          email: response.data.email,
          phone: response.data.phone,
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
      phone: form.phone.trim() || undefined
    };

    try {
      if (isEditing) {
        await api.patch(`/client/${id}`, payload);
      } else {
        await api.post('/client', payload);
      }

      navigate("/clientes", { replace: true });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-[calc(100vh-68px)] space-y-8">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Link to="/clientes" className="hover:text-blue-600">
          Clientes
        </Link>
        <span>/</span>
        <span className="text-gray-900">Novo cliente</span>
      </div>

      <div>
        <div className="flex gap-2">
          <ShieldUser size={40} className="text-blue-600"/>
          <h1 className="text-3xl font-bold text-gray-900">Novo cliente</h1>
        </div>
        <p className="mt-2 ml-2 text-gray-500">
          Cadastre um novo cliente no StockFlow.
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
