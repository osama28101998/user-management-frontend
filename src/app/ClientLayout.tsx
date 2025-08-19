"use client";

import { useAuth } from "../hooks/useAuth";
import Link from "next/link";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout, loading } = useAuth();

  console.log("ClientLayout ~ user:", user, "loading:", loading);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <nav className="bg-gray-800 p-4">
        <div className="max-w-7xl mx-auto flex justify-between">
          <div className="flex space-x-4">
            <Link href="/" className="text-white hover:text-gray-300">
              Home
            </Link>
            {user && (
              <>
                <Link href="/users" className="text-white hover:text-gray-300">
                  Users
                </Link>
                <Link href="/roles" className="text-white hover:text-gray-300">
                  Roles
                </Link>
                <Link
                  href="/permissions"
                  className="text-white hover:text-gray-300"
                >
                  Permissions
                </Link>
              </>
            )}
          </div>
          {user ? (
            <button onClick={logout} className="text-white hover:text-gray-300">
              Logout
            </button>
          ) : (
            <Link href="/login" className="text-white hover:text-gray-300">
              Login
            </Link>
          )}
        </div>
      </nav>
      <main className="max-w-7xl mx-auto p-4">{children}</main>
    </>
  );
}