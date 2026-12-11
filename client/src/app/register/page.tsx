"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "../lib/auth";
import type { UserRole } from "../types";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    university: "",
    role: "STUDENT" as UserRole,
  });

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    try {
      registerUser(form);
      router.push(`/dashboard/${form.role.toLowerCase()}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    }
  }

  return (
    <section className="container-shell py-16">
      <div className="mx-auto max-w-lg">
        <div className="mb-8 text-center">
          <h1 className="page-heading">Create your account</h1>
          <p className="mt-3 text-slate-500">Join the Task community.</p>
        </div>

        <form onSubmit={submit} className="card space-y-5">
          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div>
            <label className="form-label">I want to join as</label>
            <div className="grid grid-cols-2 gap-3">
              {(["STUDENT", "CLIENT"] as UserRole[]).map((role) => (
                <button
                  type="button"
                  key={role}
                  onClick={() => setForm({ ...form, role })}
                  className={`rounded-lg border p-4 text-sm font-bold ${
                    form.role === role
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-slate-200"
                  }`}
                >
                  {role === "STUDENT" ? "I'm a student" : "I'm a client"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="form-label">Full name</label>
            <input
              className="form-input"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="form-label">Email address</label>
            <input
              className="form-input"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </div>

          {form.role === "STUDENT" && (
            <div>
              <label className="form-label">University / Institution</label>
              <input
                className="form-input"
                value={form.university}
                onChange={(e) =>
                  setForm({ ...form, university: e.target.value })
                }
                placeholder="Your institution"
              />
            </div>
          )}

          <div>
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              minLength={6}
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="At least 6 characters"
            />
          </div>

          <button className="btn-primary w-full" type="submit">
            Create account
          </button>
          <p className="text-center text-sm text-slate-500">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-emerald-600">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
