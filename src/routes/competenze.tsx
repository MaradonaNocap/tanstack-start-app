import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHero, Section, Reveal, Highlight, Card, PageNav } from "@/components/site/Page";

export const Route = createFileRoute("/competenze")({
  head: () => ({
    meta: [
      { title: "Competenze · Relazione FSL" },
      { name: "description", content: "Competenze di cittadinanza, soft skills e tecnico-professionali secondo standard Europass." },
    ],
  }),
  component: Competenze,
});

const cittadinanza = [
  "Imparare ad imparare", "Progettare e organizzare", "Comunicare in modo adeguato",
  "Collaborare e partecipare", "Agire in modo autonomo e responsabile", "Risolvere problemi",
  "Individuare collegamenti", "Acquisire e interpretare informazioni",
];
const soft = [
  { t: "Problem solving", d: "Analisi di situazioni complesse e diagnostica dei guasti veicolari." },
  { t: "Capacità decisionali", d: "Decisioni consapevoli basate su dati, sotto supervisione." },
  { t: "Comunicazione", d: "Linguaggio professionale con colleghi e clienti." },
  { t: "Tempo & stress", d: "Gestire più attività e mantenere la calma sotto pressione." },
  { t: "Lavoro di gruppo", d: "Collaborazione, ascolto e contributo agli obiettivi comuni." },
  { t: "Iniziativa", d: "Proporre idee e adattarsi a situazioni nuove." },
  { t: "Orientamento ai risultati", d: "Perseverare verso obiettivi specifici." },
  { t: "Miglioramento continuo", d: "Apertura al feedback e ricerca costante di crescita." },
];
const tecnico = [
  { t: "Gestione processi", d: "Procedure standardizzate per revisione e manutenzione." },
  { t: "Qualità & sicurezza", d: "Standard ISO, norme di sicurezza, DPI e protezione." },
  { t: "Analisi tecnica", d: "Componenti meccanici, sistemi elettronici, materiali." },
  { t: "Misurazione", d: "Calibri, manometri, dati diagnostici." },
  { t: "Controllo & collaudo", d: "Controlli funzionali, prove su pista, ispezione visiva." },
  { t: "Software diagnostico", d: "Software OBD, lettura fault codes, generazione rapporti." },
];

function Competenze() {
  return (
    <Page>
      <PageHero
        number="04"
        eyebrow="Capitolo quarto · Competenze"
        title={<>Tre famiglie,<br/>un <em className="text-rust">vocabolario</em>.</>}
        lead="Le competenze sviluppate, classificate secondo lo standard Europass: cittadinanza, soft skills e tecnico-professionali."
      />

      <Section>
        <Highlight title="Framework">
          Le competenze sono state sviluppate secondo il Quadro Europeo delle Competenze Chiave
          per l'Apprendimento Permanente e gli standard Europass, garantendo validità e
          riconoscibilità a livello internazionale.
        </Highlight>
      </Section>

      <Section number="04.1" eyebrow="Competenze di cittadinanza" title={<>Le abilità per <em>partecipare</em><br/>alla vita di tutti i giorni.</>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/15">
          {cittadinanza.map((c, i) => (
            <Reveal key={c} delay={i * 0.04}>
              <div className="bg-paper p-6 h-full hover:bg-accent transition-colors">
                <div className="num-display text-3xl text-ink/40 mb-3">{String(i+1).padStart(2,"0")}</div>
                <div className="font-serif text-xl leading-tight">{c}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section number="04.2" eyebrow="Soft skills" title={<>Otto comportamenti,<br/><em>essenziali</em> nel lavoro.</>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {soft.map((s, i) => <Card key={s.t} i={i} title={s.t}>{s.d}</Card>)}
        </div>
      </Section>

      <Section number="04.3" eyebrow="Tecnico-professionali" title={<>Le competenze<br/>del <em>mestiere</em>.</>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tecnico.map((s, i) => <Card key={s.t} i={i} title={s.t}>{s.d}</Card>)}
        </div>
      </Section>

      <Section number="04.4" eyebrow="Livelli Europass" title={<>Una scala<br/>per <em>misurarsi</em>.</>}>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { lvl: "B1 · Buono", items: ["Comunicazione professionale","Lavoro in team","Time management","Problem solving base","Software diagnostico"] },
            { lvl: "A2 · Intermedio", items: ["Diagnosi tecnica base","Analisi sistemi meccanici","Analisi sistemi elettronici","Documentazione tecnica","Autonomia decisionale"] },
            { lvl: "A1 · Base", items: ["Terminologia tecnica","Conoscenza normative","Consapevolezza settore","Interesse e curiosità"] },
          ].map((g, i) => (
            <Reveal key={g.lvl} delay={i * 0.1}>
              <div className={`p-7 border h-full ${i === 0 ? "bg-ink text-paper border-ink" : "border-ink/15"}`}>
                <div className="label opacity-70 mb-2">Livello</div>
                <div className="font-serif text-3xl mb-5">{g.lvl}</div>
                <ul className="space-y-2 text-sm">
                  {g.items.map(x => <li key={x} className="flex gap-2"><span className="text-accent">—</span>{x}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <PageNav prev={{ to: "/attivita", label: "Attività Svolte" }} next={{ to: "/valutazione", label: "Conclusioni" }} />
    </Page>
  );
}