"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const router = useRouter();

  function logout() {
    localStorage.removeItem("login");

    router.push("/login");
  }

  return (
    <div className="w-64 h-screen bg-blue-700 text-white p-5">
      <h1 className="text-2xl font-bold mb-10">MyBunda</h1>

      <ul className="space-y-4">
        <li>
          <Link
            href="/"
            className={`block p-2 rounded ${
              pathname === "/" ? "bg-blue-900" : "hover:bg-blue-500"
            }`}
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            href="/users"
            className={`block p-2 rounded ${
              pathname === "/users" ? "bg-blue-900" : "hover:bg-blue-500"
            }`}
          >
            Users
          </Link>
        </li>

        <li>
          <Link
            href="/document"
            className={`block p-2 rounded ${
              pathname === "/document" ? "bg-blue-900" : "hover:bg-blue-500"
            }`}
          >
            Document
          </Link>
        </li>

        <li>
          <Link
            href="/setting"
            className={`block p-2 rounded ${
              pathname === "/setting" ? "bg-blue-900" : "hover:bg-blue-500"
            }`}
          >
            Setting
          </Link>
        </li>
      </ul>

      <button onClick={logout} className="bg-red-500 w-full mt-10 py-2 rounded">
        Logout
      </button>
    </div>
  );
}
