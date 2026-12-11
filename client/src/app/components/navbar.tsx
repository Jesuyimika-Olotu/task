"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "../types";
import { getCurrentUser } from "../lib/storage";
import { logoutUser } from "../lib/auth";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  function handleLogout() {
    logoutUser();
    setUser(null);
    router.push("/");
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="container-shell flex h-16 items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-black tracking-tight text-emerald-600"
        >
          task<span className="text-slate-900">.</span>
        </Link>

        <div className="flex items-center gap-5 text-sm font-medium">
          <Link href="/tasks" className="text-slate-600 hover:text-emerald-600">
            Explore tasks
          </Link>

          {user ? (
            <>
              <Link
                href={`/dashboard/${user.role.toLowerCase()}`}
                className="hidden text-slate-600 hover:text-emerald-600 sm:block"
              >
                Dashboard
              </Link>
              {user.role === "CLIENT" && (
                <Link
                  href="/tasks/create"
                  className="hidden text-slate-600 hover:text-emerald-600 sm:block"
                >
                  Post a task
                </Link>
              )}
              <button onClick={handleLogout} className="btn-secondary">
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-slate-600 hover:text-emerald-600"
              >
                Log in
              </Link>
              <Link href="/register" className="btn-primary">
                Get started
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
