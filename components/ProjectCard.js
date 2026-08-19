import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <article className="surface group relative flex h-full flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1.5 hover:border-cyan-300/30 hover:shadow-2xl hover:shadow-cyan-950/20">
      {/* Top accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

      <div className="flex h-full flex-col p-6 sm:p-7">
        {/* Category + project number */}
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            {project.category}
          </span>

          <span className="text-xs font-medium text-slate-600 transition group-hover:text-slate-400">
            Project
          </span>
        </div>

        {/* Title */}
        <h2 className="mt-6 text-2xl font-bold tracking-tight text-white transition group-hover:text-cyan-50">
          {project.title}
        </h2>

        {/* Description */}
        <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-6">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600">
            Technologies
          </p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-slate-300 transition group-hover:border-white/15 group-hover:text-slate-200"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Project link */}
        <div className="mt-7 border-t border-white/10 pt-5">
          <Link
            href={`/projects/${project.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-all duration-200 hover:gap-3 hover:text-cyan-200"
          >
            Explore project
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}