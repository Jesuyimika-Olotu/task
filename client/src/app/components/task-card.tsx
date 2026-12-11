import Link from "next/link";
import type { Task } from "../types";

export default function TaskCard({ task }: { task: Task }) {
  return (
    <article className="card flex flex-col justify-between">
      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="category-pill">{task.categoryLabel}</span>
          <span className="text-xs font-semibold text-emerald-700">
            {task.status}
          </span>
        </div>

        <h3 className="mb-2 text-lg font-bold text-slate-900">{task.title}</h3>
        <p className="mb-4 text-sm leading-6 text-slate-600">
          {task.description}
        </p>
      </div>

      <div>
        <div className="mb-4 flex flex-wrap justify-between gap-2 text-sm">
          <span className="font-bold text-slate-900">
            ₦{task.budgetMin.toLocaleString()} – ₦
            {task.budgetMax.toLocaleString()}
          </span>
          <span className="text-slate-500">Due {task.deadline}</span>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-sm text-slate-500">{task.clientName}</span>
          <Link
            href={`/tasks/${task.id}`}
            className="font-semibold text-emerald-600 hover:text-emerald-700"
          >
            View task →
          </Link>
        </div>
      </div>
    </article>
  );
}
