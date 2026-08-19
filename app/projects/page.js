import ProjectFilter from "../../components/ProjectFilter";
import { portfolioProjects } from "./data";

export const dynamic = "force-dynamic";

async function refreshProjectData() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=3",
    { next: { revalidate: 3600 } }
  );

  if (!response.ok) {
    throw new Error("Project data refresh failed.");
  }

  return response.json();
}

export default async function ProjectsPage() {
  try {
    await refreshProjectData();
  } catch {
    /* Portfolio projects remain available. */
  }

  return (
    <section className="relative mx-auto max-w-6xl pb-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

      {/* Page header */}
      <div className="relative">
        <p className="eyebrow">Portfolio</p>

        <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="page-title mt-0">
              Selected work
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              A selection of projects spanning full-stack development, data
              analytics, and process mining.
            </p>
          </div>

          <div className="hidden rounded-xl border border-white/10 bg-slate-900/50 px-5 py-3 text-right backdrop-blur sm:block">
            <p className="text-2xl font-bold text-white">
              {portfolioProjects.length}
            </p>

            <p className="text-xs uppercase tracking-wider text-slate-500">
              Projects
            </p>
          </div>
        </div>
      </div>

      {/* Project collection */}
      <div className="relative mt-12">
        <ProjectFilter projects={portfolioProjects} />
      </div>
    </section>
  );
}