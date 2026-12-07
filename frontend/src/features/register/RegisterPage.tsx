import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { FloatingInput } from "../../components/ui/FloatingInput";
import { FloatingDateInput } from "../../components/ui/FloatingDateInput";
import { api } from "../../lib/api";

export const RegisterPage = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      await api.post("/user", {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        birthDate: birthDate || undefined,
        password,
      });

      navigate("/login", { replace: true });
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : null;

      setError(
        Array.isArray(message)
          ? message.join(" ")
          : typeof message === "string"
            ? message
            : "Não foi possível realizar o cadastro.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl rounded-xl bg-white p-12 shadow-lg"
      >
        <span className="flex">
          <h1 className="text-3xl font-bold text-gray-800">Stock</h1>
          <h1 className="text-3xl font-bold text-cyan-600">Flow</h1>
        </span>

        <p className="mt-3 text-gray-500">Cadastre uma conta facilmente</p>

        <div className="mt-9">
          <FloatingInput
            label="Nome *"
            id="name"
            value={name}
            required
            onChange={(event) => setName(event.target.value)}
          />

          <div className="mt-3">
            <FloatingInput
              label="E-mail *"
              id="email"
              type="email"
              value={email}
              required
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="mt-3">
            <FloatingInput
              label="Telefone"
              id="phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(formatPhone(event.target.value))}
              
            />
          </div>

          <div className="mt-3">
            <FloatingDateInput
              label="Data de Nascimento"
              id="birthDate"
              value={birthDate}
              onChange={(event) => setBirthDate(event.target.value)}
            />
          </div>

          <div className="mt-4">
            <FloatingInput
              label="Senha *"
              id="password"
              type="password"
              value={password}
              required
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-9 w-full rounded-xl bg-blue-600 p-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Cadastrando..." : "Cadastrar"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;
