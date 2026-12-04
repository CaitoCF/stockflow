import { FloatingInput } from "../../components/ui/FloatingInput";
import { useState } from "react";
import { Link } from "react-router";

export const LoginPage = () => {
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    console.log({
      email,
      password,
    });
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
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
            <div>
              <FloatingInput
                label="E-mail"
                id="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="mt-5">
              <FloatingInput
                label="Senha"
                id="password"
                value={password}
                type="password"
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <button
              type="submit"
              className="mt-9 w-full rounded-xl bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
            >
              Entrar
            </button>

            <div className="flex justify-between text-center items-stretch">
              <Link
                to="/lembrar"
                className="mt-4 pl-1 hover:bg-gray-200 rounded-xl h-10 w-50 font-semibold p-2"
              >
                Esqueceu sua senha?
              </Link>

              <Link
                to="/cadastro"
                className="mt-4 pl-1 hover:bg-gray-200 rounded-xl h-10 w-50 font-semibold p-2"
              >
                Cadastre-se
              </Link>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default LoginPage;
