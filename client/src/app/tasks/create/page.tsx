"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "../../components/protected-route";
import { categories } from "../../lib/mock-data";
import { getCurrentUser, getTasks, saveTasks } from "../../lib/storage";
import type { Task, TaskCategory } from "../../types";

const templates: Record<
  string,
  {
    title: string;
    description: string;
    deliverables: string;
    requirements: string;
    criteria: string;
  }
> = {
  GRAPHIC_DESIGN: {
    title: "Design a graphic or promotional material",
    description:
      "Describe the design required, its purpose, target audience and preferred style.",
    deliverables: "Final design file\nEditable source file",
    requirements: "Graphic design experience\nKnowledge of design tools",
    criteria:
      "Design follows the supplied brief\nFinal files are delivered in the requested formats",
  },
  PRESENTATION_DOCUMENTS: {
    title: "Prepare or format a presentation/document",
    description:
      "Describe the source material, document type, intended audience and expected length.",
    deliverables: "Completed document\nEditable source file",
    requirements: "Document formatting skills\nGood written communication",
    criteria: "Content is accurate\nFormatting is consistent",
  },
  RESEARCH_INFORMATION: {
    title: "Conduct structured research or information gathering",
    description:
      "Specify the research topic, location or scope, number of records and information fields required.",
    deliverables: "Completed research spreadsheet or report\nSource references",
    requirements: "Research skills\nAttention to detail",
    criteria:
      "Information is accurate and traceable\nAll requested fields are completed",
  },
  VIDEO_AUDIO: {
    title: "Complete a video or audio production task",
    description:
      "Specify the supplied media, required output, length and any formatting instructions.",
    deliverables:
      "Completed audio/video file\nRequired project or transcript files",
    requirements: "Relevant audio/video editing skills",
    criteria: "Output follows the brief\nAudio/video quality is acceptable",
  },
};

function CreateTaskForm() {
  const router = useRouter();
  const [category, setCategory] = useState<TaskCategory>("GRAPHIC_DESIGN");
  const [title, setTitle] = useState(templates.GRAPHIC_DESIGN.title);
  const [description, setDescription] = useState(
    templates.GRAPHIC_DESIGN.description
  );
  const [deliverables, setDeliverables] = useState(
    templates.GRAPHIC_DESIGN.deliverables
  );
  const [requirements, setRequirements] = useState(
    templates.GRAPHIC_DESIGN.requirements
  );
  const [criteria, setCriteria] = useState(templates.GRAPHIC_DESIGN.criteria);
  const [budgetMin, setBudgetMin] = useState("5000");
  const [budgetMax, setBudgetMax] = useState("10000");
  const [deadline, setDeadline] = useState("");
  const [error, setError] = useState("");

  function changeCategory(value: TaskCategory) {
    setCategory(value);
    const template = templates[value] || {
      title: `Complete a ${categories
        .find((item) => item.value === value)
        ?.label.toLowerCase()} task`,
      description:
        "Describe the exact scope of work, quantity, context and expected outcome.",
      deliverables: "Completed work in the agreed format",
      requirements: "Relevant skills and attention to detail",
      criteria:
        "All agreed deliverables are supplied and meet the stated requirements",
    };
    setTitle(template.title);
    setDescription(template.description);
    setDeliverables(template.deliverables);
    setRequirements(template.requirements);
    setCriteria(template.criteria);
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const user = getCurrentUser();
    if (!user || user.role !== "CLIENT") {
      setError("A client account is required.");
      return;
    }

    const min = Number(budgetMin);
    const max = Number(budgetMax);

    if (min <= 0 || max < min) {
      setError("Enter a valid budget range.");
      return;
    }

    if (new Date(deadline) <= new Date()) {
      setError("The deadline must be in the future.");
      return;
    }

    const categoryLabel =
      categories.find((item) => item.value === category)?.label || category;

    const task: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      category,
      categoryLabel,
      budgetMin: min,
      budgetMax: max,
      deadline,
      deliverables: deliverables
        .split("\n")
        .map((v) => v.trim())
        .filter(Boolean),
      requirements: requirements
        .split("\n")
        .map((v) => v.trim())
        .filter(Boolean),
      acceptanceCriteria: criteria
        .split("\n")
        .map((v) => v.trim())
        .filter(Boolean),
      clientId: user.id,
      clientName: user.fullName,
      status: "OPEN",
      createdAt: new Date().toISOString(),
    };

    saveTasks([task, ...getTasks()]);
    router.push("/dashboard/client");
  }

  return (
    <form onSubmit={submit} className="card space-y-5">
      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>
      )}

      <div>
        <label className="form-label">Choose a task category</label>
        <select
          className="form-input"
          value={category}
          onChange={(e) => changeCategory(e.target.value as TaskCategory)}
        >
          {categories.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="form-label">Task title</label>
        <input
          className="form-input"
          required
          minLength={8}
          maxLength={100}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div>
        <label className="form-label">Scope and description</label>
        <textarea
          className="form-input min-h-32"
          required
          minLength={20}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
        Your selected category provides a starting template. Make the scope and
        expected output specific before publishing.
      </p>

      <div>
        <label className="form-label">Deliverables (one per line)</label>
        <textarea
          className="form-input min-h-24"
          required
          value={deliverables}
          onChange={(e) => setDeliverables(e.target.value)}
        />
      </div>

      <div>
        <label className="form-label">
          Skills and requirements (one per line)
        </label>
        <textarea
          className="form-input min-h-24"
          required
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
        />
      </div>

      <div>
        <label className="form-label">Acceptance criteria (one per line)</label>
        <textarea
          className="form-input min-h-24"
          required
          value={criteria}
          onChange={(e) => setCriteria(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="form-label">Minimum budget (₦)</label>
          <input
            className="form-input"
            type="number"
            min="1"
            required
            value={budgetMin}
            onChange={(e) => setBudgetMin(e.target.value)}
          />
        </div>
        <div>
          <label className="form-label">Maximum budget (₦)</label>
          <input
            className="form-input"
            type="number"
            min="1"
            required
            value={budgetMax}
            onChange={(e) => setBudgetMax(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="form-label">Submission deadline</label>
        <input
          className="form-input"
          type="date"
          required
          min={new Date().toISOString().split("T")[0]}
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
      </div>

      <button className="btn-primary w-full" type="submit">
        Publish task
      </button>
    </form>
  );
}

export default function CreateTaskPage() {
  return (
    <ProtectedRoute role="CLIENT">
      <section className="container-shell max-w-3xl py-14">
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-emerald-600">
          Client workspace
        </p>
        <h1 className="page-heading">Create a task</h1>
        <p className="mb-8 mt-3 text-slate-500">
          Choose a predefined category and provide clear deliverables and
          expectations.
        </p>
        <CreateTaskForm />
      </section>
    </ProtectedRoute>
  );
}
