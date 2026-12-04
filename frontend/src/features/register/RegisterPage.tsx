import { FloatingInput } from "../../components/ui/FloatingInput";
import { useState } from "react";
import { FloatingDateInput } from "../../components/ui/FloatingDateInput";

export const RegisterPage = () => {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [phone, setPhone] = useState("");

  const [birthDate, setBirthDate] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    console.log({
      email,
      phone,
      birthDate,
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
          <span className="flex">
            <h1 className="text-3xl font-bold text-gray-800">Stock</h1>
            <h1 className="text-3xl font-bold text-cyan-600">Flow</h1>
          </span>

          <p className="mt-3 text-gray-500">Cadastre uma conta facilmente</p>

          <div className="mt-9">
            <div>
              <FloatingInput
                label="Nome *"
                id="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div className="mt-3">
              <FloatingInput
                label="E-mail *"
                id="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="mt-3">
              <FloatingInput
                label="Telefone"
                id="phone"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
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
                value={password}
                type="password"
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <button
              type="submit"
              className="mt-9 w-full rounded-xl bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
            >
              Cadastrar
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default RegisterPage;
