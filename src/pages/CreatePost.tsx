import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { createPostRequest } from "../services/posts";
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!token) {
      setError("Debes iniciar sesión para crear un post");
      return;
    }

    if (form.title.trim() === "" || form.content.trim() === "") {
      setError("El título y contenido son obligatorios");
      return;
    }

    try {
      setLoading(true);

      const res = await createPostRequest(token, form.title, form.content);

      if (res._id) {
        navigate("/");
      } else {
        setError(res.message || "Error al crear el post");
      }
    } catch (error) {
      setError("No se pudo conectar con el servidor");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 px-6 py-10">
      <div className="max-w-2xl mx-auto">

        <h1 className="text-3xl font-bold text-red-400 mb-8">
          Crear nuevo post
        </h1>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="text-sm text-zinc-300">Título</label>
            <input
              type="text"
              name="title"
              onChange={handleChange}
              className="w-full bg-zinc-800 p-3 rounded mt-1 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-600"
              placeholder="Escribe un título..."
              required
            />
          </div>

          <div>
            <label className="text-sm text-zinc-300">Contenido</label>
            <textarea
              name="content"
              rows={8}
              onChange={handleChange}
              className="w-full bg-zinc-800 p-3 rounded mt-1 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-600"
              placeholder="Escribe tu contenido gamer..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 disabled:bg-red-800 w-full py-3 rounded text-lg transition font-semibold"
          >
            {loading ? "Publicando..." : "Publicar Post"}
          </button>
        </form>
      </div>
    </div>
  );
}
