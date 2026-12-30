export default function About({ data, name }) {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20"
    >
      <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
        {data.title}
      </h2>

      <div className="mt-10 grid items-center gap-10 md:grid-cols-12">
        {/* Foto */}
        <div className="md:col-span-4">
          <div className="mx-auto aspect-square max-w-[260px] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-1.5">
            <img
              src={data.image}
              alt={name}
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>

        {/* Texto */}
        <div className="space-y-4 md:col-span-8">
          {data.paragraphs.map((text, index) => (
            <p
              key={index}
              className="text-base leading-relaxed text-zinc-400"
            >
              {text}
            </p>
          ))}

          <div className="flex flex-wrap gap-2 pt-3">
            {data.highlights.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}