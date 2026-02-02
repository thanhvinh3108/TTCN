import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1 className="font-bold text-sky-500 text-4xl mb-6">
        Not Found Page
      </h1>
      <Link to="/">
        <button className="cursor-pointer px-6 py-3 rounded-3xl bg-amber-200 hover:bg-amber-300 transition">
          Go Back Home
        </button>
      </Link>
    </div>
  );
}
