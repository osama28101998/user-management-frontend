'use client'
import { useAuth } from '../hooks/useAuth';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-2xl mx-auto p-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Welcome to User Management System</h1>
        {user ? (
          <p className="text-lg text-gray-600">Manage users, roles, and permissions from the navigation bar above.</p>
        ) : (
          <p className="text-lg text-gray-600">Please log in to access the system.</p>
        )}
      </div>
    </div>
  );
}