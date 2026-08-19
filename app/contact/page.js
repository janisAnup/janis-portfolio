import ContactForm from "../../components/ContactForm";

export default function ContactPage() {
  return (
    <section className="relative mx-auto max-w-6xl pb-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        {/* Contact information */}
        <div className="surface rounded-2xl p-7 sm:p-8">
          <p className="eyebrow">Contact</p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s connect.
          </h1>

          <p className="mt-5 leading-8 text-slate-300">
            For an opportunity, project, or conversation about development and
            analytics, please get in touch.
          </p>

          {/* Contact details */}
          <div className="mt-9 space-y-4">
            <a
              href="mailto:janisanup@gmail.com"
              className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4 transition duration-200 hover:border-cyan-300/25 hover:bg-cyan-300/[0.04]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-lg text-cyan-300">
                @
              </span>

              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Email
                </p>

                <p className="mt-1 truncate text-sm font-medium text-slate-200 transition group-hover:text-cyan-300">
                  janisanup@gmail.com
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-400/10 text-lg text-violet-300">
                ◉
              </span>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Location
                </p>

                <p className="mt-1 text-sm font-medium text-slate-200">
                  Bangalore, Karnataka
                </p>
              </div>
            </div>

            <a
              href="tel:+917349251100"
              className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4 transition duration-200 hover:border-cyan-300/25 hover:bg-cyan-300/[0.04]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-lg text-cyan-300">
                ☎
              </span>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Phone
                </p>

                <p className="mt-1 text-sm font-medium text-slate-200 transition group-hover:text-cyan-300">
                  +91 7349251100
                </p>
              </div>
            </a>
          </div>

          {/* Small callout */}
          <div className="mt-7 rounded-xl border border-cyan-300/10 bg-cyan-300/[0.04] p-5">
            <p className="text-sm font-semibold text-white">
              Have a project in mind?
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Send me a message and I&apos;ll get back to you as soon as
              possible.
            </p>
          </div>
        </div>

        {/* Contact form */}
        <div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}