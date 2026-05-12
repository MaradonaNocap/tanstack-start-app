import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-ink/15 bg-bone">
      <div className="overflow-hidden border-b border-ink/15 py-6" aria-hidden="true">
        <div className="ticker-track flex whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-10 pr-10 font-serif italic text-5xl md:text-7xl text-ink/70">
              {["Pozzuoli", "·", "Ottobre — Marzo", "·", "Officina", "·", "Diagnosi", "·", "Revisione", "·"].map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <div className="label text-ink/50">Colophon</div>
          <p className="font-serif text-2xl mt-3 leading-snug">
            Relazione di Formazione<br />Sul Lavoro <em>(FSL)</em>
          </p>
          <p className="text-sm text-ink/60 mt-4">
            Centro Revisione Flegreo S.r.l. — Pozzuoli (NA).
          </p>
        </div>
        <div>
          <div className="label text-ink/50">Capitoli</div>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              ["L'Azienda", "/azienda"],
              ["L'Esperienza", "/esperienza"],
              ["Attività", "/attivita"],
              ["Competenze", "/competenze"],
              ["Conclusioni", "/valutazione"],
            ].map(([t, h]) => (
              <li key={h}>
                <Link to={h} className="hover-line">{t}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="label text-ink/50">Periodo</div>
          <p className="font-serif text-2xl mt-3">Ottobre — Marzo</p>
          <p className="text-sm text-ink/60 mt-4">
            Progetto formativo scolastico · 2026
          </p>
        </div>
      </div>
      <div className="border-t border-ink/15 py-5 text-center text-xs label text-ink/50">
        © 2026 — Tutti i diritti riservati
      </div>
    </footer>
  );
}