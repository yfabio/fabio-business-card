import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center min-h-[70vh] p-6">
      <h1 className="text-6xl font-extrabold mb-2">404</h1>
      <h2 className="text-2xl font-semibold text-zinc-600 mb-2">
        Page Not Found
      </h2>
      <p className="text-zinc-600 mb-2">
        Sorry, the page you are looking for does not exist
      </p>
      <Link
        to="/"
        className="inline-block bg-indigo-600 text-white px-6 py-2 rounded  hover:bg-indigo-800 transition duration-300">
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
