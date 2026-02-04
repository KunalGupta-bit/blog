import posts from "../data/posts";
import BlogCard from "../components/BlogCard";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Blog Posts
        </h1>

        <div className="space-y-6">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
