import { Code2, ExternalLink } from "lucide-react";

export default function Projects({ title, projects, lang }) {
  return (
    <section id="projects" className="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20">
      <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
        {title}
      </h2>

      <div className="mt-10 flex flex-col gap-8">
        {projects.map((project) => (
          <article
            key={project.title}
            className="grid overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition-colors hover:border-zinc-700 md:grid-cols-12"
          >
            {/* Imagen */}
            <div className="aspect-video w-full overflow-hidden bg-zinc-900 md:col-span-5 md:aspect-auto">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            {/* Contenido */}
            <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-8">
              <div>
                <h3 className="text-xl font-semibold text-zinc-100">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs font-medium text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 pt-2">
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:bg-zinc-800"
                  >
                    <Code2 className="h-4 w-4 text-emerald-400" />
                    {lang === "es" ? "Ver código" : "View code"}
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {lang === "es" ? "Demo en vivo" : "Live demo"}
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
