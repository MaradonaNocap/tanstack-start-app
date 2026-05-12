import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Indice", n: "00" },
  { to: "/azienda", label: "L'Azienda", n: "01" },
  { to: "/esperienza", label: "L'Esperienza", n: "02" },
  { to: "/attivita", label: "Attività", n: "03" },
  { to: "/competenze", label: "Competenze", n: "04" },
  { to: "/valutazione", label: "Conclusioni", n: "05" },
] as const;

export function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 24);
    onS();
    window.addEventListener("scroll", onS, { passive: true });
    return () => window.removeEventListener("scroll", onS);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "backdrop-blur-md bg-paper/75 border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <span className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-ink text-paper">
              <svg viewBox="0 0 24 24" className="w-5 h-5 spin-slow" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>
                <circle cx="12" cy="12" r="4"/>
              </svg>
            </span>
            <div className="leading-tight">
              <div className="label text-ink/60">Relazione FSL</div>
              <div className="font-serif text-lg">Centro Revisione Flegreo</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.slice(1).map((l) => {
              const active = pathname === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`relative px-4 py-2 text-sm transition-colors ${active ? "text-ink" : "text-ink/60 hover:text-ink"}`}
                >
                  <span className="label mr-2 opacity-60">{l.n}</span>
                  <span className="font-serif text-base">{l.label}</span>
                  {active && (
                    <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            className="lg:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setOpen((v) => !v)}
            aria-label="Apri menu"
          >
            <span className={`block h-px w-6 transition-all duration-300 ${open ? "bg-paper translate-y-[7px] rotate-45" : "bg-ink"}`} />
            <span className={`block h-px w-6 transition-opacity duration-300 ${open ? "opacity-0 bg-paper" : "bg-ink"}`} />
            <span className={`block h-px w-6 transition-all duration-300 ${open ? "bg-paper -translate-y-[7px] -rotate-45" : "bg-ink"}`} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ink text-paper lg:hidden"
          >
            <div className="pt-24 px-6">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * i, duration: 0.4 }}
                  className="border-b border-paper/15"
                >
                  <Link to={l.to} className="flex items-baseline justify-between py-5">
                    <span className="label text-paper/50">{l.n}</span>
                    <span className="font-serif text-3xl">{l.label}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}