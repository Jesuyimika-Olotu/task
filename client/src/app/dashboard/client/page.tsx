"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProtectedRoute from "../../components/protected-route";
import {
  getApplications,
  getCurrentUser,
  getTasks,
  saveApplications,
} from "../../lib/storage";
import type { Application, Task, User } from "../../types";

function ClientDashboardContent() {
  const [user, setUser] = useState<User | null>(null);
  const [myTasks, setMyTasks] = useState<Task[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);

  function refresh() {
    const current = getCurrentUser();
    setUser(current);
    const tasks = getTasks().filter((task) => task.clientId === current?.id);
    setMyTasks(tasks);
    setApplications(
      getApplications().filter((app) =>
        tasks.some((task) => task.id === app.taskId)
      )
    );
  }

  useEffect(() => {
    refresh();
  }, []);

  function updateApplication(id: string, status: Application["status"]) {
    const all = getApplications().map((app) =>
      app.id === id ? { ...app, status } : app
    );
    saveApplications(all);
    refresh();
  }

  return (
    <section className="container-shell py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Client workspace
          </p>
          <h1 className="page-heading mt-2">
            Welcome, {user?.fullName || "Client"}
          </h1>
          <p className="mt-2 text-slate-500">
            Manage your tasks and review student applications.
          </p>
        </div>
        <Link href="/tasks/create" className="btn-primary">
          + Create a task
        </Link>
      </div>

      <div className="mb-9 grid gap-4 sm:grid-cols-3">
        {[
          ["Tasks created", myTasks.length],
          [
            "Open tasks",
            myTasks.filter((task) => task.status === "OPEN").length,
          ],
          ["Applications received", applications.length],
        ].map(([label, value]) => (
          <div className="card" key={label}>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-black">{value}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-5 text-xl font-bold">My tasks</h2>
      {myTasks.length ? (
        <div className="mb-10 grid gap-4 md:grid-cols-2">
          {myTasks.map((task) => (
            <div className="card" key={task.id}>
              <span className="category-pill">{task.categoryLabel}</span>
              <h3 className="my-3 font-bold">{task.title}</h3>
              <p className="text-sm text-slate-500">
                ₦{task.budgetMin.toLocaleString()} – ₦
                {task.budgetMax.toLocaleString()}
              </p>
              <p className="mt-2 text-sm text-slate-500">
                {applications.filter((app) => app.taskId === task.id).length}{" "}
                application(s)
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mb-10 rounded-xl border border-dashed border-slate-300 py-12 text-center">
          <p className="font-bold">You haven't created a task yet.</p>
          <Link
            href="/tasks/create"
            className="mt-3 inline-block font-semibold text-emerald-600"
          >
            Create your first task →
          </Link>
        </div>
      )}

      <h2 className="mb-5 text-xl font-bold">Applications received</h2>
      {applications.length ? (
        <div className="space-y-4">
          {applications.map((app) => {
            const task = myTasks.find((item) => item.id === app.taskId);
            return (
              <div className="card" key={app.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold">{app.studentName}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Applied for: {task?.title}
                    </p>
                  </div>
                  <span className="category-pill">{app.status}</span>
                </div>
                <p className="my-4 text-sm leading-6 text-slate-600">
                  {app.coverLetter}
                </p>
                {app.status === "PENDING" && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => updateApplication(app.id, "ACCEPTED")}
                      className="btn-primary"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => updateApplication(app.id, "REJECTED")}
                      className="btn-secondary"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-slate-500">
          No applications have been received yet.
        </p>
      )}
    </section>
  );
}

export default function ClientDashboard() {
  return (
    <ProtectedRoute role="CLIENT">
      <ClientDashboardContent />
    </ProtectedRoute>
  );
}
