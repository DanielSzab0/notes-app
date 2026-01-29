import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-300 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 mb-6">
          Oops! It seems like you took a wrong turn
        </p>
        <Link
          href={"/"}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Click here to go back home
        </Link>
      </div>
    </div>
  );
}
