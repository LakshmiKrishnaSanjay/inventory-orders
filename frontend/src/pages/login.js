"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // for navigation
import { login } from "@/services/authServices.js";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  const handleLogin = async () => {
    setError("");
    try {
      const data = await login(email, password);

      // store token if needed
      sessionStorage.setItem("token", data.token);
       sessionStorage.setItem("role", data.role);

      // navigate based on role
      if (data.role === "admin") router.push("/dashboard/admin");
      else if (data.role === "staff") router.push("/dashboard/staff");
      else router.push("/dashboard/viewer");
      
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="p-6 border rounded shadow-md w-96 bg-white text-black">
        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>

        {error && <p className="text-red-500 mb-3">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          Login
        </button>

        <p className="mt-4 text-center text-gray-500 text-sm">
          Don't have an account?{" "}
          <Link href="/signup" className="text-blue-600">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
