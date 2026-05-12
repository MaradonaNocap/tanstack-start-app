import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Page, Reveal, Section, Highlight } from "@/components/site/Page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Relazione FSL · Centro Revisione Flegreo" },
      { name: "description", content: "Relazione di Formazione Sul Lavoro presso Centro Revisione Flegreo S.r.l., Pozzuoli — un viaggio editoriale tra teoria e officina." },
    ],
  }),
  component: Index,
});

const chapters = [
  { n: "01", to: "/azienda", title: "L'Azienda", desc: "Officina e centro revisioni autorizzato dalla Motorizzazione Civile, Pozzuoli." },
  { n: "02", to: "/esperienza", title: "L'Esperienza", desc: "Sei mesi a tu per tu con il mestiere: obiettivi, metodologia, supervisione." },
  { n: "03", to: "/attivita", title: "Attività Svolte", desc: "Diagnosi, controllo, sicurezza: dall'osservazione alla partecipazione." },
  { n: "04", to: "/competenze", title: "Competenze", desc: "Cittadinanza, soft skills, tecnico-professionali secondo standard Europass." },
  { n: "05", to: "/valutazione", title: "Conclusioni", desc: "Bilancio personale: ciò che resta, ciò che si è trasformato." },
] as const;

function Index() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <Page>
      {/* HERO */}
      <section ref={ref} className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-12 md:pt-20 pb-24 overflow-hidden">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-4 label text-ink/60"
            >
              <span className="w-10 h-px bg-ink/40" />
              Relazione finale · Anno scolastico 2025/26 · Pozzuoli (NA)
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="display mt-8 text-[15vw] md:text-[10vw] leading-[0.85]"
            >
              Formazione<br />
              <span className="italic text-rust">Sul</span> Lavoro
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-12 grid md:grid-cols-12 gap-8 items-end"
            >
              <p className="md:col-span-5 md:col-start-2 text-lg md:text-xl text-ink/75 leading-relaxed">
                Documento conclusivo del percorso svolto presso il <em>Centro Revisione Flegreo S.r.l.</em>:
                obiettivi formativi, attività operative, competenze acquisite e
                <strong> valutazione complessiva</strong> dell'esperienza.
              </p>
              <div className="md:col-span-5 md:col-start-8 flex flex-col gap-3">
                <Link to="/azienda" className="group inline-flex items-center justify-between bg-ink text-paper px-6 py-4">
                  <span className="font-serif text-lg">Inizia la lettura</span>
                  <span className="label group-hover:translate-x-1 transition-transform">Cap. 01 →</span>
                </Link>
                <Link to="/valutazione" className="group inline-flex items-center justify-between border border-ink/30 px-6 py-4">
                  <span className="font-serif text-lg">Vai alle conclusioni</span>
                  <span className="label">Cap. 05 →</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative gear */}
        <motion.svg
          style={{ y, rotate }}
          viewBox="0 0 200 200"
          className="hidden md:block absolute right-[-60px] top-24 w-[420px] h-[420px] text-ink/10 pointer-events-none"
          fill="currentColor"
        >
          <path d="M100 30l8 18 19-4 4 19 18 8-9 18 9 18-18 8-4 19-19-4-8 18-8-18-19 4-4-19-18-8 9-18-9-18 18-8 4-19 19 4z" />
          <circle cx="100" cy="100" r="25" fill="var(--paper)" />
        </motion.svg>
      </section>

      {/* TICKER */}
      <div className="border-y border-ink/15 py-4 overflow-hidden bg-bone">
        <div className="ticker-track flex gap-12 whitespace-nowrap label text-ink/70">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-12 pr-12">
              {["Officina", "Diagnosi computerizzata", "Norme di sicurezza", "Europass", "Tutor aziendale", "Pista di prova", "DPI", "Revisione obbligatoria"].map((s, i) => (
                <span key={i} className="flex items-center gap-12">
                  {s}
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* INDEX OF CHAPTERS */}
      <Section number="§" eyebrow="Indice della relazione" title={<>Cinque capitoli, un<br/><em>filo conduttore</em>.</>}>
        <div className="border-t border-ink/20">
          {chapters.map((c, i) => (
            <Reveal key={c.to} delay={i * 0.05}>
              <Link
                to={c.to}
                className="group grid grid-cols-12 gap-4 items-baseline border-b border-ink/15 py-7 md:py-9 transition-colors hover:bg-ink hover:text-paper px-2 md:px-4 -mx-2 md:-mx-4"
              >
                <span className="col-span-2 md:col-span-1 num-display text-3xl md:text-4xl text-accent">{c.n}</span>
                <span className="col-span-10 md:col-span-4 font-serif text-2xl md:text-4xl">{c.title}</span>
                <span className="col-span-12 md:col-span-6 text-sm md:text-base text-ink/60 group-hover:text-paper/70">
                  {c.desc}
                </span>
                <span className="hidden md:block md:col-span-1 text-right label opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* TWO COLUMN EDITORIAL */}
      <Section number="¶" eyebrow="Premessa" title={<>Tra l'aula<br/>e il <em className="text-rust">banco di lavoro</em>.</>}>
        <div className="grid md:grid-cols-12 gap-10">
          <Reveal className="md:col-span-6 md:col-start-2 space-y-6 text-lg leading-relaxed text-ink/80">
            <p>La Formazione Sul Lavoro costituisce il momento in cui le competenze maturate in aula vengono verificate, integrate e consolidate in un contesto operativo reale. La scuola fornisce il <em>metodo</em>; l'azienda restituisce la <em>misura</em> della complessità applicativa.</p>
            <p>Il Centro Revisione Flegreo S.r.l., autorizzato dalla Motorizzazione Civile, ha ospitato il percorso per l'intera durata prevista, garantendo affiancamento qualificato, accesso alle procedure operative e un quadro chiaro degli standard professionali del settore.</p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-4 space-y-6">
            <div className="border border-ink/20 p-6">
              <div className="label text-ink/50">Periodo</div>
              <div className="font-serif text-3xl mt-2">Ott — Mar</div>
            </div>
            <div className="border border-ink/20 p-6">
              <div className="label text-ink/50">Sede</div>
              <div className="font-serif text-3xl mt-2">Pozzuoli, NA</div>
            </div>
            <div className="bg-accent text-ink p-6">
              <div className="label">Standard</div>
              <div className="font-serif text-3xl mt-2">Europass</div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Highlight title="Obiettivo">
          Consolidare competenze tecniche, trasversali e di cittadinanza, favorendo
          una <em>transizione consapevole</em> verso il mondo del lavoro e integrando
          il percorso scolastico con un'esperienza professionale strutturata e verificabile.
        </Highlight>
      </Section>
    </Page>
  );
}
