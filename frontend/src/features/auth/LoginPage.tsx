import { useState } from "react";
import type { SubmitEvent } from "react";
import axios from "axios";

import { Link, useNavigate } from "react-router";

import { FloatingInput } from "../../components/ui/FloatingInput";
import { useAuth } from "../../contexts/AuthContext";

export const LoginPage = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      await signIn(email.trim(), password);

      navigate("/", { replace: true });
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : null;

      setError(
        Array.isArray(message)
          ? message.join(" ")
          : typeof message === "string"
            ? message
            : "Não foi possível realizar o login.",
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
        <div className="flex">
          <img
            src="/stockflow-icon.svg"
            alt="StockFlow"
            className="h-20 w-20 object-contain"
          />

          <div>
            <span className="flex">
              <h1 className="text-3xl font-bold text-gray-800">Stock</h1>

              <h1 className="text-3xl font-bold text-cyan-600">Flow</h1>
            </span>

            <p className="mt-3 text-gray-500">
              Entre na sua conta ou cadastre-se
            </p>
          </div>
        </div>

        <div className="mt-9">
          <FloatingInput
            label="E-mail"
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <div className="mt-5">
            <FloatingInput
              label="Senha"
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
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
            {isSubmitting ? "Entrando..." : "Entrar"}
          </button>

          <div className="flex items-stretch justify-between text-center">
            <Link
              to="/lembrar"
              className="mt-4 h-10 w-50 rounded-xl p-2 pl-1 font-semibold hover:bg-gray-200"
            >
              Esqueceu sua senha?
            </Link>

            <Link
              to="/cadastro"
              className="mt-4 h-10 w-50 rounded-xl p-2 pl-1 font-semibold hover:bg-gray-200"
            >
              Cadastre-se
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
