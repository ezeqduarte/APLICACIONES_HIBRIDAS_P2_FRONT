import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPostByIdRequest, updatePostRequest } from "../services/posts";
import { useAuth } from "../context/AuthContext";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token, user } = useAuth();

  const [form, setForm] = useState({ title: "", content: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPost() {
      try {
        const res = await getPostByIdRequest(id!);

        if (res.createdBy._id !== user?.id) {
          navigate("/");
          return;
        }

        setForm({
          title: res.title,
          content: res.content,
        });
      } catch (err) {
        setError("Error al cargar el post");
      }
    }
    loadPost();
  }, [id]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const res = await updatePostRequest(id!, token!, form.title, form.content);

      if (res._id) {
        navigate(`/post/${id}`);
      } else {
        setError("No se pudo actualizar el post");
      }
    } catch (err) {
      setError("Error al conectar con el servidor");
    }
  }

  return (
    <div className="px-6 py-10 bg-zinc-900 min-h-screen text-zinc-100">
      <h1 className="text-3xl font-bold text-red-400 mb-8">Editar Post</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">

        <div>
          <label className="text-sm">Título</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full p-3 bg-zinc-800 rounded"
          />
        </div>

        <div>
          <label className="text-sm">Contenido</label>
          <textarea
            name="content"
            rows={8}
            value={form.content}
            onChange={handleChange}
            className="w-full p-3 bg-zinc-800 rounded"
          ></textarea>
        </div>

        <button className="bg-red-600 px-4 py-2 rounded hover:bg-red-700">
          Guardar cambios
        </button>

      </form>
    </div>
  );
}
