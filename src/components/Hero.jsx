import { ArrowRight, Download, ExternalLink, MapPin } from "lucide-react";

export default function Hero({ data, info }) {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 pt-20 md:pt-28">
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
        {data.badge}
      </div>

      <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl">
        {info.fullName}
      </h1>

      <p className="mt-3 text-xl font-medium text-emerald-400 sm:text-2xl">
        {data.role}
      </p>

      <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        {data.summary}
      </p>

      <div className="mt-4 flex items-center gap-1.5 text-sm text-zinc-500">
        <MapPin className="h-4 w-4" />
        <span>{info.location}</span>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
        >
          {data.ctaProjects}
          <ArrowRight className="h-4 w-4" />
        </a>

        <a
          href={data.cvFile}
          download
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
        >
          <Download className="h-4 w-4 text-emerald-400" />
          {data.ctaCv}
        </a>

        <a
          href={info.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100"
        >
          GitHub
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        <a
          href={info.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100"
        >
          LinkedIn
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
