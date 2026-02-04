import { Link } from "react-router-dom";

const BlogCard = ({ post }) => {
  return (
    <div className="bg-white rounded-xl p-6 mb-6 shadow-md hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-2xl font-semibold text-gray-800 mb-3">
        {post.title}
      </h2>

      <p className="text-sm text-gray-500 mb-2">
        {post.date} • {post.readTime}
      </p>
        <p className="text-gray-700 mb-4">
        {post.excerpt}
      </p>

      <Link
        to={`/post/${post.id}`}
        className="inline-block text-indigo-600 font-medium hover:text-indigo-800 transition-colors"
      >
        Read More →
      </Link>
    </div>
  );
};

export default BlogCard;
