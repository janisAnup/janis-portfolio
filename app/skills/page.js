const groups = {
  "Programming": ["Python", "Java", "C"],
  "Web Development": ["React.js", "JavaScript", "HTML5", "CSS3", "Flask"],
  "Databases": ["MongoDB", "MySQL"],
  "Data & Analytics": [
    "Pandas",
    "Matplotlib",
    "Tableau",
    "Power BI",
    "Celonis",
  ],
  "Tools & Concepts": [
    "Git",
    "VS Code",
    "OOP",
    "Data Structures",
    "SDLC",
    "REST APIs",
  ],
};

export default function SkillsPage() {
  return (
    <section className="relative mx-auto max-w-6xl pb-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-64 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

      {/* Header */}
      <div className="relative max-w-3xl">
        <p className="eyebrow">Skills & Technologies</p>

        <h1 className="page-title">
          My toolkit
        </h1>

        <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
          A growing technical toolkit built through academic work, practical
          projects, internships, and hands-on development.
        </p>
      </div>

      {/* Skills */}
      <div className="relative mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(groups).map(([group, skills], index) => (
          <article
            key={group}
            className={`surface group relative overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 ${
              index === 0
                ? "md:col-span-2 lg:col-span-1"
                : ""
            }`}
          >
            {/* Accent line */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

            {/* Number */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                  0{index + 1}
                </p>

                <h2 className="mt-2 text-xl font-bold text-white">
                  {group}
                </h2>
              </div>

              <span className="text-2xl font-bold text-slate-800 transition group-hover:text-slate-700">
                {skills.length}
              </span>
            </div>

            {/* Skills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-300/30 hover:bg-cyan-300/5 hover:text-cyan-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Bottom message */}
      <div className="relative mt-8 rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">
              Always learning, always building.
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Currently focused on full-stack development and modern web
              applications.
            </p>
          </div>

          <span className="w-fit rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1.5 text-xs font-medium text-cyan-300">
            Learning in progress
          </span>
        </div>
      </div>
    </section>
  );
}