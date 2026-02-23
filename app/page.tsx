import Link from "next/link";

export default function Home() {
  return (
    <div className="p-64.5 max-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex flex-col justify-center items-center gap-6">

      <h1 className="text-3xl font-bold mb-4 justify-center inline-flex items-center align-middle text-gray-800">
       WELCOME
      </h1>

      <Link
        href="/users"
        className="bg-blue-500 text-white px-4 py-2 rounded justify-center inline-flex items-center transition hover:bg-blue-600"
      >
        CLICK ME
      </Link>

    </div>
  );
}
