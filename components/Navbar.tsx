"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {

  const pathname = usePathname();

  return (
    <nav className="bg-black shadow-sm border-b">

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link href="/" className="text-xl font-bold text-blue-600">
          CRUD APP
        </Link>

        <div className="flex gap-6">

          <Link
            href="/"
            className={`font-medium ${
              pathname === "/"
                ? "text-blue-600"
                : "text-gray-600 hover:text-blue-600"
            }`}
          >
            Home
          </Link>
             |
          <Link
            href="/users"
            className={`font-medium ${
              pathname === "/users"
                ? "text-blue-600"
                : "text-gray-600 hover:text-blue-600"
            }`}
          >
            Users
          </Link>

        </div>

      </div>

    </nav>
  );
}
