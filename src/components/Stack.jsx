export default function Stack({ title, stack }) {
  return (
    <section id="stack" className="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20">
      <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
        {title}
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {Object.entries(stack).map(([category, items]) => (
          <div
            key={category}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
              {category}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {items.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-sm text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
