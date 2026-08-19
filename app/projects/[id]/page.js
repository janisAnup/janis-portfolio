import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioProjects } from "../data";

export function generateStaticParams() { return portfolioProjects.map(({ id }) => ({ id })); }

export default function ProjectDetailPage({ params }) {
  const project = portfolioProjects.find((item) => item.id === params.id);
  if (!project) notFound();
  return <article className="max-w-3xl"><Link href="/projects" className="text-sm font-semibold text-cyan-300 hover:text-cyan-200">← Back to projects</Link><p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">{project.category}</p><h1 className="mt-3 text-4xl font-bold">{project.title}</h1><p className="mt-5 text-lg leading-8 text-slate-300">{project.details}</p><h2 className="mt-10 text-xl font-semibold">Technologies used</h2><div className="mt-4 flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="rounded-full bg-slate-800 px-3 py-1 text-sm text-cyan-200">{technology}</span>)}</div></article>;
}
