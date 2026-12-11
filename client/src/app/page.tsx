import Link from "next/link";
import TaskCard from "../app/components/task-card";
import { tasks, categories } from "../app/lib/mock-data";

export default function HomePage() {
  return (
    <>
      <section className="bg-slate-950 py-24 text-white">
        <div className="container-shell grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="mb-5 inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-bold tracking-widest text-emerald-400">
              THE STUDENT WORK MARKETPLACE
            </span>
            <h1 className="mb-6 text-5xl font-black leading-tight md:text-6xl">
              Real Skills. <span className="text-emerald-400">Real Tasks.</span>{" "}
              Real Opportunities.
            </h1>
            <p className="mb-8 max-w-xl leading-7 text-slate-300">
              Find flexible work, gain practical experience, and earn from your
              skills. Or get specific tasks completed by capable people.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/tasks" className="btn-primary">
                Explore tasks
              </Link>
              <Link
                href="/register"
                className="rounded-lg border border-slate-600 px-5 py-3 text-sm font-bold hover:bg-slate-800"
              >
                Join Task
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-700 bg-slate-900 p-7">
            <p className="mb-5 text-sm font-bold uppercase tracking-widest text-emerald-400">
              Opportunities that matter
            </p>
            {[
              [
                "01",
                "Discover structured tasks",
                "Find clearly defined work with specific deliverables.",
              ],
              [
                "02",
                "Apply with your skills",
                "Show clients why you are the right person for the task.",
              ],
              [
                "03",
                "Deliver and grow",
                "Build experience through real-world assignments.",
              ],
            ].map(([number, title, description]) => (
              <div key={number} className="mb-6 flex gap-4 last:mb-0">
                <span className="font-black text-emerald-400">{number}</span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space container-shell">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-emerald-600">
              Explore opportunities
            </p>
            <h2 className="page-heading">Find work that fits your skills</h2>
          </div>
          <Link
            href="/tasks"
            className="hidden font-semibold text-emerald-600 sm:block"
          >
            View all tasks →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.slice(0, 8).map((category) => (
            <Link
              key={category.value}
              href={`/tasks?category=${category.value}`}
              className="rounded-xl border border-slate-200 p-4 text-sm font-semibold transition hover:border-emerald-500 hover:bg-emerald-50"
            >
              {category.label}{" "}
              <span className="float-right text-emerald-600">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-shell">
          <div className="mb-8">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-emerald-600">
              Recently listed
            </p>
            <h2 className="page-heading">Explore available tasks</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {tasks.slice(0, 4).map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/tasks" className="btn-primary">
              Browse all tasks
            </Link>
          </div>
        </div>
      </section>

      <section className="section-space container-shell grid gap-10 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-emerald-600">
            For students
          </p>
          <h2 className="page-heading">Turn your skills into opportunities.</h2>
          <p className="my-5 leading-7 text-slate-600">
            Find manageable assignments, build your portfolio, gain experience,
            and earn while learning.
          </p>
          <Link href="/register" className="btn-primary">
            Join as a student
          </Link>
        </div>
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-emerald-600">
            For clients
          </p>
          <h2 className="page-heading">Get specific work done.</h2>
          <p className="my-5 leading-7 text-slate-600">
            Choose from structured task templates, define your requirements, and
            connect with capable students.
          </p>
          <Link href="/register" className="btn-secondary">
            Join as a client
          </Link>
        </div>
      </section>

      <footer className="bg-slate-950 py-10 text-center text-sm text-slate-400">
        <p className="text-xl font-black text-white">task.</p>
        <p className="mt-2">Real Skills. Real Tasks. Real Opportunities.</p>
        <p className="mt-5">© 2026 Task. All rights reserved.</p>
      </footer>
    </>
  );
}
