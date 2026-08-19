import Link from "next/link";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/skills", "Skills"],
  ["/achievements", "Achievements"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#070b18]/75 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center text-xl font-bold tracking-tight text-white"
        >
          Janis
          <span className="ml-0.5 text-cyan-300 transition group-hover:text-cyan-200">
            .
          </span>
        </Link>

        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-sm font-medium text-slate-300 sm:gap-x-6">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="group relative py-1 transition duration-200 hover:text-cyan-300"
            >
              {label}

              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-cyan-300 transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}