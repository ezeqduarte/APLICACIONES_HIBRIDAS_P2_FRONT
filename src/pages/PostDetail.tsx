import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/posts/${id}`)
      .then(res => res.json())
      .then(setPost);
  }, [id]);

  if (!post)
    return <p className="text-zinc-300 p-6">Cargando post...</p>;

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 px-6 py-10">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold mb-4 text-red-400">
          {post.title}
        </h1>

        <div className="text-zinc-400 text-sm mb-6">
          Publicado por{" "}
          <span className="text-zinc-100 font-medium">
            {post.createdBy.username}
          </span>{" "}
          • {new Date(post.createdAt).toLocaleString()}
        </div>

        <p className="text-lg leading-relaxed text-zinc-200">
          {post.content}
        </p>

      </div>
    </div>
  );
}