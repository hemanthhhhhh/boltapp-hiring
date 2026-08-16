import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="mx-auto mt-16 max-w-md text-center">
      <h1 className="text-3xl font-bold">Welcome</h1>

      <p className="mt-2 text-gray-600">
        Choose an option to continue:
      </p>

      <div className="mt-8 flex flex-col gap-4">
        <Link
          to="/register"
          className="rounded-md bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          Create an account
        </Link>

        <Link
          to="/checkout"
          className="rounded-md border border-gray-300 px-4 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
        >
          Log In
        </Link>
      </div>
    </div>
  );
}