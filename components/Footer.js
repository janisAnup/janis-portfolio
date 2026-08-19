export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-slate-950/30">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-center sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:text-left">
        <div>
          <p className="font-semibold text-white">
            Janis<span className="text-cyan-300">.</span>
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Software Developer · Data Analytics
          </p>
        </div>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} Janis Anup. All rights reserved.
        </p>
      </div>
    </footer>
  );
}