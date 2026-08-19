import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="space-y-24 pb-16">

      {/* HERO */}
      <section className="relative grid min-h-[68vh] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">

        {/* Hero background glow */}
        <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative">
          <p className="eyebrow">
            Software Developer · Data Analytics
          </p>

          <h1 className="mt-5 max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <span className="text-cyan-300">Janis Anup.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            I build practical digital solutions with a focus on web
            development, data, and backend systems.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-300"
            >
              Explore my work
            </Link>

            <Link
              href="/contact"
              className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-cyan-300 hover:text-cyan-300"
            >
              Let&apos;s connect
            </Link>
          </div>

          {/* Small intro stats */}
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-7">
            <div>
              <p className="text-2xl font-bold text-white">MCA</p>
              <p className="mt-1 text-xs text-slate-400">
                Currently pursuing
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">Web</p>
              <p className="mt-1 text-xs text-slate-400">
                Development focus
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">Data</p>
              <p className="mt-1 text-xs text-slate-400">
                Analytics interest
              </p>
            </div>
          </div>
        </div>

        {/* PROFILE CARD */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] bg-cyan-400/10 blur-2xl" />

          <aside className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-2xl shadow-black/30 backdrop-blur">
            <div className="relative aspect-[4/4.5] overflow-hidden bg-slate-950">
              <Image
                src="/images/janis-anup-portfolio.jpeg"
                alt="Janis Anup"
                fill
                priority
                className="object-cover object-top transition duration-500 hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 420px"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-6 pt-24">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-cyan-300 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  Currently learning
                </span>

                <h2 className="mt-3 text-2xl font-bold text-white">
                  Full Stack Development
                </h2>
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm leading-6 text-slate-400">
                Exploring modern web technologies while strengthening my
                foundations in programming, databases, and scalable
                application development.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Technical foundation</p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Technologies I work with
            </h2>
          </div>

          <Link
            href="/skills"
            className="hidden text-sm font-medium text-cyan-300 transition hover:text-cyan-200 sm:block"
          >
            View all skills →
          </Link>
        </div>

        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 sm:grid-cols-3 lg:grid-cols-6">
          {[
            "JavaScript",
            "React",
            "Next.js",
            "Python",
            "MongoDB",
            "Tailwind CSS",
          ].map((technology) => (
            <div
              key={technology}
              className="border-b border-r border-white/10 px-5 py-5 text-center text-sm font-medium text-slate-300 transition hover:bg-white/[0.04] hover:text-cyan-300"
            >
              {technology}
            </div>
          ))}
        </div>
      </section>

      {/* WHAT I DO */}
      <section>
        <div className="max-w-2xl">
          <p className="eyebrow">Beyond coding</p>

          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Building, learning &amp; solving.
          </h2>

          <p className="mt-4 leading-7 text-slate-400">
            I enjoy turning ideas into working applications while exploring
            different areas of software development and data.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="surface group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30">
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-400/10 text-lg text-cyan-300">
              &lt;/&gt;
            </div>

            <h3 className="text-lg font-semibold text-white">
              Web Development
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Creating responsive interfaces and practical web applications
              using modern frontend and backend technologies.
            </p>
          </div>

          <div className="surface group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-300/30">
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-violet-400/10 text-lg text-violet-300">
              {"{ }"}
            </div>

            <h3 className="text-lg font-semibold text-white">
              Backend &amp; APIs
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Working with databases, REST APIs and server-side logic to build
              reliable application functionality.
            </p>
          </div>

          <div className="surface group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/30">
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10 text-lg text-emerald-300">
              ↗
            </div>

            <h3 className="text-lg font-semibold text-white">
              Data &amp; Analytics
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Exploring data-driven solutions, process analytics and
              dashboards to turn information into useful insights.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Selected work</p>

            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Featured projects
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
              A quick look at some of the things I&apos;ve built and explored.
            </p>
          </div>

          <Link
            href="/projects"
            className="w-fit rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
          >
            View all projects →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">

          <Link
            href="/projects"
            className="surface group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-300">
                Web Development
              </span>

              <span className="text-slate-500 transition group-hover:text-cyan-300">
                ↗
              </span>
            </div>

            <h3 className="mt-6 text-xl font-semibold text-white">
              Web Applications
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Practical applications focused on clean interfaces,
              functionality and responsive design.
            </p>
          </Link>

          <Link
            href="/projects"
            className="surface group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-300/30"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-violet-400/10 px-2.5 py-1 text-xs font-medium text-violet-300">
                Data
              </span>

              <span className="text-slate-500 transition group-hover:text-violet-300">
                ↗
              </span>
            </div>

            <h3 className="mt-6 text-xl font-semibold text-white">
              Analytics Solutions
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Projects combining data processing, analytics and visual
              dashboards to communicate useful insights.
            </p>
          </Link>

          <Link
            href="/projects"
            className="surface group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/30"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                Full Stack
              </span>

              <span className="text-slate-500 transition group-hover:text-emerald-300">
                ↗
              </span>
            </div>

            <h3 className="mt-6 text-xl font-semibold text-white">
              Backend Systems
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Applications involving APIs, databases and server-side
              functionality.
            </p>
          </Link>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="surface relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
        <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-80 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative">
          <p className="eyebrow">Have something in mind?</p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s build something useful.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-400">
            Interested in my work or want to get in touch? Explore my
            portfolio or send me a message.
          </p>

          <div className="mt-7 flex justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Contact me
            </Link>

            <Link
              href="/about"
              className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-300"
            >
              About me
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}