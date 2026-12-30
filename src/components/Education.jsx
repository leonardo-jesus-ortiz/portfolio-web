import { GraduationCap } from "lucide-react";

export default function Education({ title, items }) {
  return (
    <section id="education" className="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20">
      <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
        {title}
      </h2>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6"
          >
            <div>
              <GraduationCap className="h-5 w-5 text-emerald-400" />
              <h3 className="mt-4 text-base font-semibold text-zinc-100">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">{item.institution}</p>
            </div>
            <span className="mt-4 inline-block text-xs font-medium text-emerald-400">
              {item.period}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
