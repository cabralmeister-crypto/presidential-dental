import { useEffect, useState } from "react";
import { Phone, Menu, X, CalendarCheck } from "lucide-react";
import { practice } from "../data";

const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit Us", href: "#visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-soft py-2"
          : "bg-transparent py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between container-px">
        <a href="#top" className="flex items-center gap-3">
          <Logo dark={scrolled} />
          <div className="leading-tight">
            <span
              className={`block font-display text-lg font-600 tracking-tight ${
                scrolled ? "text-ink" : "text-white"
              }`}
            >
              Presidential Dental
            </span>
            <span
              className={`block text-[11px] font-medium uppercase tracking-[0.18em] ${
                scrolled ? "text-brand-600" : "text-brand-100"
              }`}
            >
              Associates · Chicago
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-brand-500 ${
                scrolled ? "text-ink/80" : "text-white/90"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={practice.phoneHref}
            className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
              scrolled ? "text-brand-700" : "text-white"
            }`}
          >
            <Phone className="h-4 w-4" />
            {practice.phone}
          </a>
          <a
            href="#visit"
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-transform hover:scale-105 hover:bg-brand-700"
          >
            Book a Visit
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden ${scrolled ? "text-ink" : "text-white"}`}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      {open && (
        <div className="mx-4 mt-2 rounded-2xl bg-white p-4 shadow-soft md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-4 py-3 font-medium text-ink hover:bg-brand-50"
            >
              {l.label}
            </a>
          ))}
          <a
            href={practice.phoneHref}
            className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-brand-50 px-4 py-3 font-semibold text-brand-700"
          >
            <Phone className="h-4 w-4" /> {practice.phone}
          </a>
          <a
            href="#visit"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3 font-semibold text-white"
          >
            <CalendarCheck className="h-4 w-4" /> Book a Visit
          </a>
        </div>
      )}
    </header>
  );
}

function Logo({ dark }) {
  return (
    <div
      className={`flex h-11 w-11 items-center justify-center rounded-xl shadow-soft ${
        dark ? "bg-brand-600" : "bg-white/15 backdrop-blur"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
        <path
          d="M12 3c2.5 0 3.5 1.2 5 1.2S19.8 4 20.5 4.5c.8.6.9 2 .4 4.3-.4 1.8-.5 2.6-1 4.7-.6 2.4-1.4 5.3-2.6 6.7-.7.8-1.6.4-2-.7-.4-1-.7-2.4-1.1-3.6-.4-1.1-.8-1.6-1.5-1.6s-1.1.5-1.5 1.6c-.4 1.2-.7 2.6-1.1 3.6-.4 1.1-1.3 1.5-2 .7-1.2-1.4-2-4.3-2.6-6.7-.5-2.1-.6-2.9-1-4.7-.5-2.3-.4-3.7.4-4.3C5.2 4 6 4.2 7 4.2S9.5 3 12 3Z"
          fill={dark ? "#fff" : "#fff"}
          opacity={dark ? 1 : 0.95}
        />
      </svg>
    </div>
  );
}
