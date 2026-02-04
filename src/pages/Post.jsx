import { useParams, Link } from "react-router-dom";
import posts from "../data/posts";

const Post = () => {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <p className="text-gray-600 mb-4">Post not found 😕</p>
        <Link to="/" className="text-indigo-600 hover:underline">
          Go back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <Link to="/" className="text-indigo-600 font-medium hover:underline">
          ← Back to posts
        </Link>

        <h1 className="text-4xl font-bold text-gray-800 mt-6 mb-4">
          {post.title}
        </h1>

        <p className="text-sm text-gray-500 mb-6">
          By {post.author} • {post.date} • {post.readTime}
        </p>
        <div className="prose prose-indigo max-w-none">
          {post.content.split("\n").map((para, index) => (
            <p key={index} className="mb-4">
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Post;
