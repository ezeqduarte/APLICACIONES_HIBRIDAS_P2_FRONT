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
    <div className="min-h-screen bg-zinc-900 text-zinc-100 px-6 py-10">
      <div className="max-w-4xl mx-auto">

        {user && (
          <h2 className="text-3xl mb-6 font-semibold">
            Hola <span className="text-red-500">{user.username}</span> 👋
          </h2>
        )}

        {user && (
          <div className="mb-6">
            <Link
              to="/crear"
              className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
            >
              Crear nuevo post
            </Link>
          </div>
        )}

        <div className="space-y-6">
          {posts.length === 0 ? (
            <p className="text-zinc-400">No hay posts aún 😢</p>
          ) : (
            posts.map((post) => <PostCard key={post._id} post={post} />)
          )}
        </div>

      </div>
    </div>
  );
}
