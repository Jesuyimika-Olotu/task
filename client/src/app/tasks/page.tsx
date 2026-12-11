"use client";

import { useEffect, useMemo, useState } from "react";
import TaskCard from "../components/task-card";
import { categories, tasks as sampleTasks } from "../lib/mock-data";
import { getTasks } from "../lib/storage";
import type { Task } from "../types";

export default function TasksPage() {
  const [allTasks, setAllTasks] = useState<Task[]>(sampleTasks);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");

  useEffect(() => {
    setAllTasks(getTasks());

    const params = new URLSearchParams(window.location.search);
    setCategory(params.get("category") || "ALL");
  }, []);

  const filtered = useMemo(() => {
    return allTasks.filter((task) => {
      const matchesSearch =
        `${task.title} ${task.description} ${task.clientName}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory = category === "ALL" || task.category === category;

      return matchesSearch && matchesCategory && task.status === "OPEN";
    });
  }, [allTasks, search, category]);

  return (
    <section className="container-shell py-14">
      <div className="mb-9">
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-emerald-600">
          Marketplace
        </p>
        <h1 className="page-heading">Find your next opportunity</h1>
        <p className="mt-3 text-slate-500">
          Explore clearly defined tasks and apply with your skills.
        </p>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-[1fr_280px]">
        <input
          className="form-input"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="form-input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="ALL">All categories</option>
          {categories.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <p className="mb-5 text-sm text-slate-500">
        {filtered.length} available task(s)
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 py-16 text-center">
          <h2 className="text-lg font-bold">No tasks found</h2>
          <p className="mt-2 text-sm text-slate-500">
            Try a different search term or category.
          </p>
          <button
            className="mt-4 font-semibold text-emerald-600"
            onClick={() => {
              setSearch("");
              setCategory("ALL");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
