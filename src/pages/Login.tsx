import { Link } from "react-router-dom";
import { useState } from "react";
import FloatButton from "../components/FloatButton";
import { useAuth } from "../context/AuthContext";
import { loginRequest } from "../services/auth";

export default function Login() {
  const { saveSession } = useAuth();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const res = await loginRequest(form.email, form.password);

      if (res.token && res.user) {
        saveSession(res.token, res.user);
        window.location.href = "/";
      } else {
        setError(res.message || "Credenciales incorrectas");
      }

    } catch (err) {
      console.error("Error en login:", err);
      setError("Hubo un problema al conectar con el servidor.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative px-4 bg-zinc-900">
      <FloatButton label="Volver al Inicio" to="/" />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-90"
        style={{ backgroundImage: "url('/login.avif')" }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 w-full max-w-md bg-zinc-800 p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-zinc-100 mb-6 text-center">
          Iniciar Sesión
        </h2>

        {error && (
          <p className="text-red-400 text-sm text-center mb-4">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-zinc-300 text-sm">Email</label>
            <input
              type="email"
              name="email"
              className="w-full mt-1 px-3 py-2 bg-zinc-700 text-zinc-100 rounded focus:outline-none focus:ring-2 focus:ring-red-600"
              placeholder="example@email.com"
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="text-zinc-300 text-sm">Contraseña</label>
            <input
              type="password"
              name="password"
              className="w-full mt-1 px-3 py-2 bg-zinc-700 text-zinc-100 rounded focus:outline-none focus:ring-2 focus:ring-red-600"
              placeholder="********"
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-zinc-100 py-2 mt-2 rounded transition"
          >
            Entrar
          </button>
        </form>

        <p className="text-zinc-400 text-sm text-center mt-5">
          ¿No tenés cuenta?{" "}
          <Link
            to="/register"
            className="text-red-400 hover:text-red-400 font-medium"
          >
            Registrate acá
          </Link>
        </p>
      </div>
    </div>
  );
}
