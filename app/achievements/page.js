const achievements = [
  "Microsoft Certified: Power BI Data Analyst Associate",
  "Google Generative AI Certification",
  "NPTEL – Joy of Computing Using Python",
];

export default function AchievementsPage() {
  return (
    <section className="relative mx-auto max-w-6xl pb-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-96 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

      {/* Header */}
      <div className="relative max-w-3xl">
        <p className="eyebrow">Achievements</p>

        <h1 className="page-title">
          Certifications
        </h1>

        <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
          Certifications and learning milestones that reflect my continued
          development across data analytics, artificial intelligence, and
          programming.
        </p>
      </div>

      {/* Certifications */}
      <div className="relative mt-12 grid gap-5 md:grid-cols-3">
        {achievements.map((achievement, index) => (
          <article
            key={achievement}
            className="surface group relative flex min-h-[220px] flex-col overflow-hidden rounded-2xl p-7 transition duration-300 hover:-translate-y-1.5 hover:border-cyan-300/30 hover:shadow-2xl hover:shadow-cyan-950/20"
          >
            {/* Top accent */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

            {/* Number */}
            <div className="flex items-center justify-between">
              <span className="text-4xl font-bold text-slate-800 transition group-hover:text-slate-700">
                0{index + 1}
              </span>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/10 text-lg text-cyan-300">
                ✓
              </span>
            </div>

            {/* Certification */}
            <div className="mt-auto pt-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
                Certification
              </p>

              <h2 className="mt-3 text-lg font-semibold leading-7 text-white">
                {achievement}
              </h2>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom highlight */}
      <div className="relative mt-8 overflow-hidden rounded-2xl border border-cyan-300/15 bg-gradient-to-r from-cyan-400/[0.07] to-violet-500/[0.05] p-7">
        <p className="eyebrow">
          Continuous learning
        </p>

        <h2 className="mt-2 text-xl font-bold text-white">
          Building knowledge beyond the classroom.
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">
          These certifications complement my academic background and
          hands-on project work, helping me build practical skills across
          software development and data-driven technologies.
        </p>
      </div>
    </section>
  );
}