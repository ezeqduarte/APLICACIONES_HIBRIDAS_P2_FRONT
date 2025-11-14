import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getPostByIdRequest,
  deletePostRequest,
} from "../services/posts";
import { useAuth } from "../context/AuthContext";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();

  const [post, setPost] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPost() {
      try {
        const res = await getPostByIdRequest(id!);
        setPost(res);
      } catch (err) {
        setError("Error al cargar el post");
      }
    }
    loadPost();
  }, [id]);

  async function handleDelete() {
    if (!token) return;
    if (!confirm("¿Seguro que querés eliminar este post?")) return;

    try {
      const res = await deletePostRequest(id!, token);

      if (res.message === "Post eliminado") {
        navigate("/");
      } else {
        alert("Error al eliminar el post");
      }
    } catch (err) {
      alert("Error al conectar con el servidor");
    }
  }

  if (error) return <p className="px-6 py-10 text-red-500">{error}</p>;
  if (!post) return <p className="px-6 py-10 text-zinc-300">Cargando...</p>;

  const isOwner = user?.id === post.createdBy._id;

  return (
    <div className="px-6 py-10 min-h-screen bg-zinc-900 text-zinc-100">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold text-red-400 mb-3">
          {post.title}
        </h1>

        <p className="text-sm text-zinc-400 mb-6">
          Publicado por <span className="text-zinc-100">{post.createdBy.username}</span>
        </p>

        {isOwner && (
          <div className="flex gap-4 mb-8">
            <Link
              to={`/post/edit/${post._id}`}
              className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded text-sm"
            >
              Editar
            </Link>

            <button
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm"
            >
              Eliminar
            </button>
          </div>
        )}

        <p className="whitespace-pre-line text-lg leading-relaxed text-zinc-200">
          {post.content}
        </p>

      </div>
    </div>
  );
}
