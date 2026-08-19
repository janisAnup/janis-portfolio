export default function AboutPage() {
  return (
    <section className="relative mx-auto max-w-6xl pb-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-72 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

      {/* Header */}
      <div className="relative max-w-4xl">
        <p className="eyebrow">About me</p>

        <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          A developer who enjoys turning data and ideas into useful
          applications.
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
          I am Janis Anup, an MCA student at Christ (Deemed to be University).
          My work combines Python, web development, databases, and data
          analytics. I have worked on backend systems, full-stack applications,
          process-mining dashboards, and data-driven projects while continuing
          to strengthen my software development skills.
        </p>
      </div>

      {/* Education + Experience */}
      <div className="relative mt-14 grid gap-6 lg:grid-cols-2">
        {/* Education */}
        <article className="surface rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/20">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
              🎓
            </div>

            <div>
              <p className="eyebrow">Academic journey</p>
              <h2 className="mt-1 text-2xl font-bold text-white">
                Education
              </h2>
            </div>
          </div>

          <div className="mt-8 space-y-8">
            <div className="relative border-l border-cyan-300/20 pl-6">
              <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />

              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                2026 – Present
              </p>

              <h3 className="mt-2 text-lg font-semibold text-white">
                MCA
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Christ (Deemed to be University)
              </p>
            </div>

            <div className="relative border-l border-slate-700 pl-6">
              <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-slate-500" />

              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                2023 – 2026
              </p>

              <h3 className="mt-2 text-lg font-semibold text-white">
                BCA with Analytics
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Kristu Jayanti University
              </p>

              <p className="mt-2 text-sm font-medium text-slate-300">
                CGPA: 8.4 / 10
              </p>
            </div>
          </div>
        </article>

        {/* Experience */}
        <article className="surface rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-300/20">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
              💼
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-violet-300">
                Practical experience
              </p>

              <h2 className="mt-1 text-2xl font-bold text-white">
                Experience
              </h2>
            </div>
          </div>

          <div className="mt-8 space-y-8">
            <div className="relative border-l border-violet-300/20 pl-6">
              <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-violet-300" />

              <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                June 2025 – July 2025
              </p>

              <h3 className="mt-2 text-lg font-semibold text-white">
                Python Development Intern
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Next24Tech
              </p>
            </div>

            <div className="relative border-l border-slate-700 pl-6">
              <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-slate-500" />

              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Oct 2024 – Dec 2024
              </p>

              <h3 className="mt-2 text-lg font-semibold text-white">
                Graphic Design Intern
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                The Xtremist
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* What I Work With */}
      <article className="surface relative mt-6 overflow-hidden rounded-2xl p-7">
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-400/5 blur-3xl" />

        <div className="relative">
          <p className="eyebrow">Technical toolkit</p>

          <h2 className="mt-2 text-2xl font-bold text-white">
            What I Work With
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-slate-400">
            Python, Java, C, JavaScript, React.js, HTML/CSS, Flask, MongoDB,
            MySQL, REST APIs, Git, and data analytics tools.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "Python",
              "Java",
              "C",
              "JavaScript",
              "React.js",
              "HTML/CSS",
              "Flask",
              "MongoDB",
              "MySQL",
              "REST APIs",
              "Git",
              "Data Analytics",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-300/30 hover:text-cyan-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* Current Focus */}
      <article className="relative mt-6 overflow-hidden rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-cyan-400/[0.07] to-violet-500/[0.05] p-7 shadow-2xl shadow-black/20">
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow">Where I am heading</p>

              <h2 className="mt-2 text-2xl font-bold text-white">
                Current Focus
              </h2>
            </div>

            <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs font-medium text-cyan-300">
              Full Stack Development
            </span>
          </div>

          <p className="mt-5 max-w-4xl leading-7 text-slate-300">
            I am currently focused on improving my full-stack development,
            database, API, and modern web application development skills
            through hands-on projects such as HomeBite and other academic
            projects.
          </p>
        </div>
      </article>
    </section>
  );
}