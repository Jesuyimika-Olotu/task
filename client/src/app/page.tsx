const categories = [
  { name: "Documents & Presentations", count: "CVs, reports, PowerPoint" },
  { name: "Graphic Design", count: "Flyers, posters, social graphics" },
  { name: "Video & Audio", count: "Editing, transcription, subtitles" },
  { name: "Research & Data", count: "Market research, data collection" },
  { name: "Administrative Support", count: "Virtual assistance, organization" },
  { name: "Digital & Technology", count: "Websites, forms, digital tools" },
  {
    name: "Translation & Localization",
    count: "African languages, localization",
  },
  { name: "AI Data & Evaluation", count: "Annotation, AI response review" },
];

const tasks = [
  {
    title: "Design a promotional flyer for a campus event",
    category: "Graphic Design",
    budget: "₦5,000 – ₦8,000",
    deadline: "3 days",
    client: "Campus Events Hub",
    initials: "CE",
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "Create a PowerPoint presentation from a research report",
    category: "Documents & Presentations",
    budget: "₦8,000 – ₦12,000",
    deadline: "5 days",
    client: "Research Connect",
    initials: "RC",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Research and compile a directory of local businesses",
    category: "Research & Data",
    budget: "₦6,000 – ₦10,000",
    deadline: "4 days",
    client: "Market Insights",
    initials: "MI",
    color: "bg-amber-100 text-amber-700",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <header className="border-b border-slate-100">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <a href="#" className="text-2xl font-extrabold tracking-tight">
            task<span className="text-emerald-500">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#tasks" className="transition hover:text-emerald-600">
              Find Tasks
            </a>
            <a href="#categories" className="transition hover:text-emerald-600">
              Categories
            </a>
            <a
              href="#how-it-works"
              className="transition hover:text-emerald-600"
            >
              How It Works
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#how-it-works"
              className="hidden rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:block"
            >
              Sign in
            </a>
            <a
              href="#tasks"
              className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600"
            >
              Get started
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Opportunities built around real skills
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
              Turn your skills into{" "}
              <span className="text-emerald-400">opportunities.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Find meaningful tasks, earn from your skills, and gain practical
              experience. Or get quality work done through a structured
              marketplace built for real opportunities.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#tasks"
                className="rounded-xl bg-emerald-500 px-7 py-4 font-bold text-white transition hover:bg-emerald-600"
              >
                Explore available tasks →
              </a>
              <a
                href="#how-it-works"
                className="rounded-xl border border-slate-600 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                How it works
              </a>
            </div>

            <p className="mt-8 text-sm font-medium tracking-wide text-slate-400">
              REAL SKILLS. REAL TASKS. REAL OPPORTUNITIES.
            </p>
          </div>

          {/* Hero information card */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">The Task experience</p>
                  <h2 className="mt-1 text-xl font-bold text-white">
                    Work that matters.
                  </h2>
                </div>
                <div className="rounded-xl bg-emerald-400/10 p-3 text-2xl">
                  ✦
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {[
                  {
                    title: "Choose a task",
                    description: "Find work that matches your skills.",
                    number: "01",
                  },
                  {
                    title: "Deliver real value",
                    description: "Complete clearly defined deliverables.",
                    number: "02",
                  },
                  {
                    title: "Get rewarded",
                    description: "Earn for the work you accomplish.",
                    number: "03",
                  },
                ].map((item) => (
                  <div
                    key={item.number}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-sm font-bold text-emerald-400">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">
                <span className="text-sm text-slate-400">
                  Built for people who get things done.
                </span>
                <span className="font-bold text-emerald-400">task.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Explore opportunities
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Find work that fits your skills.
          </h2>
          <p className="mt-4 leading-7 text-slate-500">
            Explore structured task categories and discover opportunities across
            different fields.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <a
              key={category.name}
              href="#tasks"
              className="group rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 font-bold text-emerald-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-bold transition group-hover:text-emerald-600">
                {category.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {category.count}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Tasks */}
      <section id="tasks" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
                Discover work
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
                Featured tasks
              </h2>
              <p className="mt-3 text-slate-500">
                A preview of the opportunities available on Task.
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              Sample listings
            </span>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {tasks.map((task) => (
              <article
                key={task.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                    {task.category}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {task.deadline}
                  </span>
                </div>

                <h3 className="mt-6 min-h-16 text-lg font-bold leading-7">
                  {task.title}
                </h3>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${task.color}`}
                  >
                    {task.initials}
                  </span>
                  <span className="text-sm font-medium text-slate-600">
                    {task.client}
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Estimated budget</p>
                    <p className="mt-1 font-bold text-slate-900">
                      {task.budget}
                    </p>
                  </div>
                  <a
                    href="#how-it-works"
                    className="rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600"
                  >
                    View details
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-8"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Simple process
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Opportunities made straightforward.
          </h2>
          <p className="mt-4 leading-7 text-slate-500">
            Task creates a clear process for clients who need work done and
            students who want to earn and build experience.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <div className="rounded-3xl bg-slate-950 p-9 text-white">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-400">
              For clients
            </p>
            <h3 className="mt-4 text-2xl font-bold">
              Get work done, with clarity.
            </h3>
            <ul className="mt-7 space-y-4 text-slate-300">
              <li>01. Choose an approved task template.</li>
              <li>02. Define the scope and deliverables.</li>
              <li>03. Review applications and select a student.</li>
              <li>04. Review the completed work.</li>
            </ul>
          </div>

          <div className="rounded-3xl bg-emerald-50 p-9">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
              For students
            </p>
            <h3 className="mt-4 text-2xl font-bold text-slate-950">
              Put your skills to work.
            </h3>
            <ul className="mt-7 space-y-4 text-slate-600">
              <li>01. Create your student profile.</li>
              <li>02. Discover tasks that match your abilities.</li>
              <li>03. Apply for suitable opportunities.</li>
              <li>04. Complete tasks and earn rewards.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div>
            <a href="#" className="text-2xl font-extrabold">
              task<span className="text-emerald-400">.</span>
            </a>
            <p className="mt-2 text-sm text-slate-400">
              Real Skills. Real Tasks. Real Opportunities.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            © 2026 Task. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
