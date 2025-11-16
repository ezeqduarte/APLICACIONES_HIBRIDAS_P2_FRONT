import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getPostByIdRequest,
  deletePostRequest,
} from "../services/posts";

import {
  getCommentsRequest,
  createCommentRequest,
  deleteCommentRequest,
} from "../services/comments";

import { useAuth } from "../context/AuthContext";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();

  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [commentText, setCommentText] = useState("");

  const [error, setError] = useState("");

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleString("es-AR", {
      dateStyle: "short",
      timeStyle: "short",
    });
  }

  useEffect(() => {
    async function load() {
      try {
        const res = await getPostByIdRequest(id!);
        setPost(res);

        const commentsRes = await getCommentsRequest(id!);
        setComments(commentsRes);
      } catch (err) {
        setError("Error al cargar el post");
      }
    }
    load();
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

  async function handleAddComment(e: any) {
    e.preventDefault();
    if (!token) return;
    if (!commentText.trim()) return;

    const newComment = await createCommentRequest(id!, commentText, token);

    setComments([newComment, ...comments]);
    setCommentText("");
  }

  async function handleDeleteComment(commentId: string) {
    if (!token) return;
    if (!confirm("¿Seguro que querés eliminar este comentario?")) return;

    const res = await deleteCommentRequest(commentId, token);

    if (res.message === "Comentario eliminado") {
      setComments(comments.filter((c) => c._id !== commentId));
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

        <p className="text-sm text-zinc-500">
          {comments.length} comentario{comments.length !== 1 ? "s" : ""}
        </p>
        <p className="text-sm text-zinc-400 mb-6">
          Publicado por{" "}
          <Link
            to={`/users/${post.createdBy._id}`}
            className="text-red-400 hover:text-red-300"
          >
            {post.createdBy.username}
          </Link>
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

        <p className="whitespace-pre-line text-lg leading-relaxed text-zinc-200 mb-12">
          {post.content}
        </p>

        <h2 className="text-2xl font-bold mb-4">Comentarios</h2>

        {user ? (
          <form onSubmit={handleAddComment} className="mb-6">
            <textarea
              className="w-full p-3 bg-zinc-800 text-zinc-100 rounded border border-zinc-700"
              placeholder="Escribe un comentario..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />

            <button className="mt-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded">
              Comentar
            </button>
          </form>
        ) : (
          <p className="text-zinc-500 mb-6">
            <Link to="/login" className="text-red-400">Inicia sesión</Link> para comentar.
          </p>
        )}

        <div className="space-y-4">
          {comments.length === 0 ? (
            <p className="text-zinc-500">No hay comentarios aún.</p>
          ) : (
            comments.map((c) => {
              const isCommentOwner = user?.id === c.createdBy._id;

              return (
                <div
                  key={c._id}
                  className="bg-zinc-800 p-4 rounded border border-zinc-700 relative"
                >
                  <p className="text-zinc-200">{c.content}</p>

                  <p className="text-sm text-zinc-500 mt-1">
                    Por{" "}
                    <Link
                      to={`/users/${c.createdBy._id}`}
                      className="text-red-400 hover:text-red-300"
                    >
                      {c.createdBy.username}
                    </Link>{" "}
                    — <span>{formatDate(c.createdAt)}</span>
                  </p>

                  {isCommentOwner && (
                    <button
                      onClick={() => handleDeleteComment(c._id)}
                      className="absolute top-2 right-2 text-red-500 hover:text-red-400 text-sm"
                    >
                      Eliminar
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}