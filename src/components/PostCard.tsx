import { Link } from "react-router-dom";

export default function PostCard({ post }: { post: any }) {
  return (
    <Link
      to={`/post/${post._id}`}
    >
      <div className="bg-zinc-800 border border-zinc-700 cursor-pointer cursor p-5 rounded-lg shadow hover:shadow-red-600/20 transition-shadow">
        <h3 className="text-xl text-red-400 font-semibold mb-2">
          {post.title}
        </h3>

        <p className="text-zinc-300 mb-4 line-clamp-2">
          {post.content}
        </p>

        <div className="text-sm text-zinc-500 mb-3">
          Publicado por{" "}
          <span className="text-zinc-100">{post.createdBy.username}</span>{" "}
          ({post.createdBy.email})
        </div>

        <Link
          to={`/post/${post._id}`}
          className="text-red-400 hover:text-red-400 font-medium"
        >
          Leer más →
        </Link>
      </div>
    </Link>
  );
}