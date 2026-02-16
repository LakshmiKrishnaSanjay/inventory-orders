"use client";

import Link from "next/link";

export default function GuestPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white">
      <h1 className="text-4xl font-bold mb-4">Welcome to Inventory & Orders System</h1>
      <p className="mb-6 text-center max-w-md">
        Manage products, track orders, and keep your store organized. Login to get started or explore features.
      </p>
      <div className="flex gap-4">
        <Link
          href="/login"
          className="px-6 py-3 bg-white text-blue-600 rounded hover:bg-gray-200 transition"
        >
          Login
        </Link>
 
      </div>
    </div>
  );
}
