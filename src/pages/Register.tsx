import { Link } from "react-router-dom";
import { useState } from "react";
import FloatButton from "../components/FloatButton";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Register data:", form); // después lo conectamos con API
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative px-4 bg-zinc-900">
      <FloatButton label="Volver al Inicio" to="/" />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-90"
        style={{ backgroundImage: "url('/register.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 w-full max-w-md bg-zinc-800 p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-zinc-100 mb-6 text-center">
          Crear Cuenta
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-zinc-300 text-sm">Usuario</label>
            <input
              type="text"
              name="username"
              className="w-full mt-1 px-3 py-2 bg-zinc-700 text-zinc-100 rounded focus:outline-none focus:ring-2 focus:ring-red-600"
              placeholder="Tu nombre de usuario"
              onChange={handleChange}
              required
            />
          </div>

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
            Registrarme
          </button>
        </form>

        <p className="text-zinc-400 text-sm text-center mt-5">
          ¿Ya tenés cuenta?{" "}
          <Link
            to="/login"
            className="text-red-500 hover:text-red-400 font-medium"
          >
            Iniciá sesión acá
          </Link>
        </p>
      </div>
    </div>
  );
}
