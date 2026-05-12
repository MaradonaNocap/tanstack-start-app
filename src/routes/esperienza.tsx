import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHero, Section, Reveal, Highlight, Card, PageNav } from "@/components/site/Page";

export const Route = createFileRoute("/esperienza")({
  head: () => ({
    meta: [
      { title: "L'Esperienza · Relazione FSL" },
      { name: "description", content: "Il percorso di Formazione Sul Lavoro: obiettivi, metodologia, risultati e supervisione." },
    ],
  }),
  component: Esperienza,
});

const obiettivi = [
  { t: "Gestione efficace", d: "Organizzare il lavoro rispettando tempistiche e priorità." },
  { t: "Documentazione", d: "Documentare correttamente attività svolte e risultati." },
  { t: "Problem solving", d: "Identificare e risolvere problemi in contesti reali." },
  { t: "Lavoro di gruppo", d: "Lavorare in team rispettando ruoli e consegne." },
  { t: "Sicurezza", d: "Acquisire e applicare consapevolezza delle norme." },
  { t: "Sviluppo competenze", d: "Soft skills: tempo, comunicazione, collaborazione." },
];

const metodologia = [
  { t: "Osservazione", d: "Analisi attenta di processi e procedure aziendali." },
  { t: "Apprendimento guidato", d: "Spiegazioni e indicazioni del tutor aziendale." },
  { t: "Partecipazione graduale", d: "Coinvolgimento progressivo nelle attività." },
  { t: "Collaborazione", d: "Lavoro in team e dinamiche di gruppo." },
  { t: "Consolidamento", d: "Pratica ripetuta e padronanza progressiva." },
  { t: "Valutazione continua", d: "Feedback costanti per il miglioramento." },
];

function Esperienza() {
  return (
    <Page>
      <PageHero
        number="02"
        eyebrow="Capitolo secondo · L'Esperienza"
        title={<>Sei mesi <em className="text-rust">in officina</em>,<br/>un percorso strutturato.</>}
        lead="Da ottobre a marzo, il percorso di Formazione Sul Lavoro presso il Centro Revisione Flegreo ha costituito una tappa fondamentale del processo formativo, integrando le conoscenze scolastiche con un'attività professionale documentata."
      />

      <Section>
        <Highlight title="Obiettivo">
          Avvicinare gli studenti al mondo del lavoro, consentendo l'applicazione pratica
          di competenze teoriche e favorendo lo sviluppo di capacità tecniche e trasversali
          essenziali per la carriera professionale.
        </Highlight>
      </Section>

      <Section number="02.1" eyebrow="Obiettivi formativi" title={<>Sei pilastri<br/>per un <em>percorso</em>.</>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {obiettivi.map((s, i) => <Card key={s.t} i={i} title={s.t}>{s.d}</Card>)}
        </div>
      </Section>

      <Section number="02.2" eyebrow="Risultati raggiunti" title={<>Tecnico,<br/>e <em>oltre il tecnico</em>.</>}>
        <div className="grid md:grid-cols-2 gap-10">
          <Reveal>
            <h3 className="font-serif text-3xl mb-4">Competenze tecniche</h3>
            <ul className="space-y-2 text-ink/80">
              {["Comprensione dei processi di revisione","Familiarità con software di diagnosi","Conoscenza sistemi meccanici ed elettronici","Apprendimento procedure standardizzate"].map(s => (
                <li key={s} className="flex gap-3"><span className="text-accent">—</span>{s}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-serif text-3xl mb-4">Competenze trasversali</h3>
            <ul className="space-y-2 text-ink/80">
              {["Migliore gestione del tempo","Comunicazione professionale efficace","Capacità di problem solving","Attitudine al lavoro collaborativo"].map(s => (
                <li key={s} className="flex gap-3"><span className="text-accent">—</span>{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section number="02.3" eyebrow="Metodologia" title={<>Un metodo che alterna<br/><em>osservazione e pratica</em>.</>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {metodologia.map((s, i) => <Card key={s.t} i={i} title={s.t}>{s.d}</Card>)}
        </div>
      </Section>

      <Section number="02.4" eyebrow="Supervisione" title={<>Tutor aziendale<br/>e <em>raccordo</em> con la scuola.</>}>
        <div className="grid md:grid-cols-2 gap-10">
          <Reveal>
            <h3 className="font-serif text-3xl mb-4">Tutor aziendale</h3>
            <ul className="space-y-2 text-ink/80">
              {["Guida nella comprensione dei processi","Spiegazioni dettagliate delle procedure","Feedback costruttivo","Supporto nelle competenze tecniche","Orientamento professionale"].map(s => (
                <li key={s} className="flex gap-3"><span className="text-accent">—</span>{s}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-serif text-3xl mb-4">Supporto scolastico</h3>
            <ul className="space-y-2 text-ink/80">
              {["Visite periodiche del tutor scolastico","Documentazione e monitoraggio","Raccordo formazione/azienda","Valutazione finale del percorso"].map(s => (
                <li key={s} className="flex gap-3"><span className="text-accent">—</span>{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <PageNav prev={{ to: "/azienda", label: "L'Azienda" }} next={{ to: "/attivita", label: "Attività Svolte" }} />
    </Page>
  );
}