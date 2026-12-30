import { useState } from "react";
import { Globe, Menu, X } from "lucide-react";

export default function Navbar({ nav, lang, setLang, name }) {
  const [open, setOpen] = useState(false);

  const toggleLang = () => setLang(lang === "es" ? "en" : "es");

  const links = [
    { href: "#projects", label: nav.projects },
    { href: "#stack", label: nav.stack },
    { href: "#education", label: nav.education },
    { href: "#contact", label: nav.contact },
    { href: "#about", label: nav.about },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
        href="#"
        className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-zinc-100"
        >
        <img
            src="/images/favicon.png"
            alt="Logo JO"
            className="h-8 w-8 rounded-lg border border-zinc-800 object-cover"
        />
        <span>
            {name}
            <span className="text-emerald-400">.</span>
        </span>
        </a>


        {/* Desktop */}
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}

          <button
            onClick={toggleLang}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
            aria-label="Cambiar idioma"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-400" />
            {lang.toUpperCase()}
          </button>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-200"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-400" />
            {lang.toUpperCase()}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-1.5 text-zinc-300 hover:bg-zinc-900"
            aria-label="Abrir menú"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-zinc-800/80 bg-zinc-950 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-zinc-300 hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
