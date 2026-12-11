"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getCurrentUser,
  getTasks,
  getApplications,
  saveApplications,
} from "../../lib/storage";
import type { Task, User } from "../../types";

function TaskDetailsContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [task, setTask] = useState<Task | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [coverLetter, setCoverLetter] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const taskId = params.id;

    const foundTask = getTasks().find((item) => item.id === taskId) || null;

    setTask(foundTask);
    setUser(getCurrentUser());
    setIsLoading(false);
  }, [params.id]);

  function apply() {
    if (!task) {
      setMessage("This task is no longer available.");
      return;
    }

    if (!user) {
      router.push("/login");
      return;
    }

    if (user.role !== "STUDENT") {
      setMessage("Only student accounts can apply for tasks.");
      return;
    }

    if (task.status !== "OPEN") {
      setMessage("This task is not currently accepting applications.");
      return;
    }

    if (!coverLetter.trim()) {
      setMessage("Please write a short application message.");
      return;
    }

    const applications = getApplications();

    const alreadyApplied = applications.some(
      (item) => item.taskId === task.id && item.studentId === user.id
    );

    if (alreadyApplied) {
      setMessage("You have already applied for this task.");
      return;
    }

    saveApplications([
      ...applications,
      {
        id: crypto.randomUUID(),
        taskId: task.id,
        studentId: user.id,
        studentName: user.fullName,
        coverLetter: coverLetter.trim(),
        status: "PENDING",
        appliedAt: new Date().toISOString(),
      },
    ]);

    setMessage("Your application has been submitted in this demo.");
    setCoverLetter("");
  }

  if (isLoading) {
    return (
      <div className="container-shell py-20 text-center">
        <p className="text-slate-500">Loading task details...</p>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="container-shell py-20 text-center">
        <h1 className="text-2xl font-bold">Task not found</h1>

        <Link href="/tasks" className="mt-4 inline-block text-emerald-600">
          Back to tasks
        </Link>
      </div>
    );
  }

  return (
    <section className="container-shell py-14">
      <Link
        href="/tasks"
        className="mb-7 inline-block text-sm font-semibold text-emerald-600"
      >
        ← Back to marketplace
      </Link>

      <div className="grid items-start gap-7 lg:grid-cols-[1fr_340px]">
        <div className="card">
          <span className="category-pill">{task.categoryLabel}</span>

          <h1 className="my-5 text-3xl font-black">{task.title}</h1>

          <p className="leading-7 text-slate-600">{task.description}</p>

          <div className="mt-8">
            <h2 className="mb-3 text-lg font-bold">Deliverables</h2>

            <ul className="list-inside list-disc space-y-2 text-sm text-slate-600">
              {task.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h2 className="mb-3 text-lg font-bold">Requirements</h2>

            <ul className="list-inside list-disc space-y-2 text-sm text-slate-600">
              {task.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h2 className="mb-3 text-lg font-bold">Acceptance criteria</h2>

            <ul className="list-inside list-disc space-y-2 text-sm text-slate-600">
              {task.acceptanceCriteria.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="card">
          <p className="text-sm text-slate-500">Task budget</p>

          <p className="my-2 text-2xl font-black text-emerald-700">
            ₦{task.budgetMin.toLocaleString()} – ₦
            {task.budgetMax.toLocaleString()}
          </p>

          <div className="my-5 border-t border-slate-100 pt-5 text-sm">
            <p className="mb-3">
              <strong>Client:</strong> {task.clientName}
            </p>

            <p className="mb-3">
              <strong>Deadline:</strong> {task.deadline}
            </p>

            <p>
              <strong>Status:</strong> {task.status}
            </p>
          </div>

          {user?.role === "STUDENT" ? (
            <div className="space-y-3">
              <label className="form-label">
                Why are you suitable for this task?
              </label>

              <textarea
                className="form-input min-h-32"
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Introduce yourself and explain your relevant skills..."
              />

              <button
                onClick={apply}
                disabled={task.status !== "OPEN"}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                Submit application
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn-primary w-full">
              Log in as a student to apply
            </Link>
          )}

          {message && (
            <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
              {message}
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}

export default function TaskDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="container-shell py-20 text-center">
          <p className="text-slate-500">Loading task details...</p>
        </div>
      }
    >
      <TaskDetailsContent />
    </Suspense>
  );
}
