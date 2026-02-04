import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="text-2xl font-bold text-indigo-600 hover:text-indigo-700"
        >
          My Blog
        </Link>

        <div className="space-x-6">
          <Link
            to="/"
            className="text-gray-600 hover:text-indigo-600 font-medium"
          >
            Home
          </Link>
          <Link
            to="/"
            className="text-gray-600 hover:text-indigo-600 font-medium"
          >
            Posts
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
