"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "../lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    try {
      const user = loginUser(email, password);
      router.push(`/dashboard/${user.role.toLowerCase()}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    }
  }

  return (
    <section className="container-shell py-20">
      <div className="mx-auto max-w-md">
        <div className="mb-8 text-center">
          <h1 className="page-heading">Welcome back</h1>
          <p className="mt-3 text-slate-500">Log in to continue to Task.</p>
        </div>

        <form onSubmit={submit} className="card space-y-5">
          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}
          <div>
            <label className="form-label">Email address</label>
            <input
              className="form-input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Log in
          </button>
          <p className="text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link href="/register" className="font-semibold text-emerald-600">
              Create one
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
