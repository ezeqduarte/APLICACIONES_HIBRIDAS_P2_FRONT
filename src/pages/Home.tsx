import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { getPostsRequest } from "../services/posts";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    getPostsRequest().then(setPosts);
  }, []);

  return (
    <div className="px-6 py-8 min-h-screen bg-zinc-900 text-zinc-100">
      <div className="flex items-center justify-between mb-6">
        {user && (
          <h2 className="text-3xl font-semibold">
            Hola <span className="text-red-400">{user.username}</span>, bienvenido al mejor blog de juegos!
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

      {posts.length === 0 ? (
        <p className="text-zinc-400">No hay posts aún</p>
      ) : (
        <div
          className="
            grid
            grid-cols-1
            gap-6
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            xl:grid-cols-5
          "
        >
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}