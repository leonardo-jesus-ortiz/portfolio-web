import { useState } from "react";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";

export default function Contact({ data, info }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(info.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
          {data.title}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-zinc-400 sm:text-base">
          {data.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${info.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
          >
            <Mail className="h-4 w-4" />
            {info.email}
          </a>

          <button
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                {data.copied}
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-zinc-400" />
                {data.copy}
              </>
            )}
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-6 text-sm text-zinc-400">
          <a
            href={info.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
          >
            GitHub <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={info.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
          >
            LinkedIn <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <footer className="mt-12 text-center text-xs text-zinc-600">
        © {new Date().getFullYear()} {info.fullName}
      </footer>
    </section>
  );
}
