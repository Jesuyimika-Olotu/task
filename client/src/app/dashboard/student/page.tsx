"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProtectedRoute from "../../components/protected-route";
import { getApplications, getCurrentUser, getTasks } from "../../lib/storage";
import type { Application, Task, User } from "../../types";

function StudentDashboardContent() {
  const [user, setUser] = useState<User | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [availableTasks, setAvailableTasks] = useState<Task[]>([]);

  useEffect(() => {
    const current = getCurrentUser();
    setUser(current);
    setApplications(
      getApplications().filter((app) => app.studentId === current?.id)
    );
    setAvailableTasks(getTasks().filter((task) => task.status === "OPEN"));
  }, []);

  return (
    <section className="container-shell py-14">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
          Student workspace
        </p>
        <h1 className="page-heading mt-2">
          Welcome, {user?.fullName || "Student"}
        </h1>
        <p className="mt-2 text-slate-500">
          Discover opportunities and track your applications.
        </p>
      </div>

      <div className="mb-9 grid gap-4 sm:grid-cols-3">
        {[
          ["Available tasks", availableTasks.length],
          ["Applications submitted", applications.length],
          [
            "Accepted applications",
            applications.filter((a) => a.status === "ACCEPTED").length,
          ],
        ].map(([label, value]) => (
          <div className="card" key={label}>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-black">{value}</p>
          </div>
        ))}
      </div>

      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-bold">My applications</h2>
        <Link href="/tasks" className="btn-primary">
          Explore tasks
        </Link>
      </div>

      {applications.length ? (
        <div className="space-y-3">
          {applications.map((app) => {
            const task = getTasks().find((item) => item.id === app.taskId);
            return (
              <div
                key={app.id}
                className="card flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="font-bold">{task?.title || "Task"}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Applied {new Date(app.appliedAt).toLocaleDateString()}
                  </p>
                </div>
                <span className="category-pill">{app.status}</span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center">
          <h3 className="font-bold">You haven't applied for any tasks yet.</h3>
          <p className="mt-2 text-sm text-slate-500">
            Explore the marketplace and find a task that fits your skills.
          </p>
          <Link
            href="/tasks"
            className="mt-4 inline-block font-semibold text-emerald-600"
          >
            Browse tasks →
          </Link>
        </div>
      )}
    </section>
  );
}

export default function StudentDashboard() {
  return (
    <ProtectedRoute role="STUDENT">
      <StudentDashboardContent />
    </ProtectedRoute>
  );
}
