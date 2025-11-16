import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { getPostsRequest, deletePostRequest } from "../services/posts";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const { user, token } = useAuth();

  useEffect(() => {
    async function loadPosts() {
      try {
        const res = await getPostsRequest();
        setPosts(res);
      } catch (err) {
        setError("Error al cargar los posts");
      }
    }
    loadPosts();
  }, []);

  async function handleDelete(id: string) {
    if (!token) return;
    const confirmacion = confirm("¿Seguro que querés eliminar este post?");
    if (!confirmacion) return;

    try {
      const res = await deletePostRequest(id, token);

      if (res.message === "Post eliminado") {
        setPosts((old) => old.filter((p) => p._id !== id));
      } else {
        alert("No se pudo eliminar el post");
      }
    } catch (err) {
      alert("Error al conectar con el servidor");
    }
  }

  return (
    <div className="px-6 py-10 bg-zinc-900 min-h-screen text-zinc-100">

      <div className="flex justify-between items-center mb-6">
        {user && (
          <h2 className="text-3xl font-semibold">
            Hola <span className="text-red-400">{user.username}</span>, bienvenido! 👋
          </h2>
        )}

        {user && (
          <Link
            to="/post/create"
            className="bg-red-600 px-4 py-2 rounded text-zinc-100 hover:bg-red-700 transition"
          >
            Crear nuevo post
          </Link>
        )}
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div
        className="
          grid grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          xl:grid-cols-5
          gap-6
        "
      >
        {posts.map((post) => (
          <PostCard key={post._id} post={post} onDelete={handleDelete} />
        ))}
      </div>

    </div>
  );
}
