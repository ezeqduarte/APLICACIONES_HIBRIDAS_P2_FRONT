import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getMyProfileRequest,
  updateMyProfileRequest,
} from "../services/user";

export default function MyProfile() {
  const { token, user, setUser } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
  });

  const [msg, setMsg] = useState("");

  useEffect(() => {
    async function load() {
      const data = await getMyProfileRequest(token!);
      setForm({ username: data.username, email: data.email });
    }
    load();
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");

    const res = await updateMyProfileRequest(token!, form);

    if (res.user) {
      setUser(res.user);
      setMsg("Perfil actualizado ✔");
    } else {
      setMsg("Error al actualizar ❌");
    }
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 p-10">
      <div className="max-w-lg mx-auto bg-zinc-800 p-6 rounded border border-zinc-700">

        <h1 className="text-3xl font-bold text-red-400 mb-6">
          Mi Perfil
        </h1>

        {msg && <p className="mb-4 text-green-400">{msg}</p>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-sm text-zinc-300">Nombre</label>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full p-3 bg-zinc-700 rounded border border-zinc-600"
            />
          </div>

          <div>
            <label className="text-sm text-zinc-300">Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 bg-zinc-700 rounded border border-zinc-600"
            />
          </div>

          <button className="bg-red-600 hover:bg-red-700 w-full py-3 rounded">
            Guardar cambios
          </button>
        </form>
      </div>
    </div>
  );
}