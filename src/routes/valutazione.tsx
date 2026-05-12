import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHero, Section, Reveal, Highlight, Card, PageNav } from "@/components/site/Page";

export const Route = createFileRoute("/valutazione")({
  head: () => ({
    meta: [
      { title: "Conclusioni · Relazione FSL" },
      { name: "description", content: "Valutazione finale e bilancio personale dell'esperienza FSL." },
    ],
  }),
  component: Valutazione,
});

const positivi = [
  { t: "Teoria → pratica", d: "La verifica concreta che le conoscenze scolastiche trovano applicazione reale." },
  { t: "Tutor competente", d: "Una guida professionale e supportiva, feedback costruttivo costante." },
  { t: "Integrazione nel team", d: "Accoglienza calorosa e ambiente di apprendimento positivo." },
  { t: "Nuove competenze", d: "Scoperta di capacità personali insospettate." },
  { t: "Crescita professionale", d: "Comprensione della professionalità del lavoro moderno." },
  { t: "Autostima", d: "Fiducia rafforzata nelle proprie capacità e potenziale." },
];

const discipline = [
  { t: "Fisica & meccanica", d: "Principi applicati al funzionamento dei sistemi veicolari." },
  { t: "Elettrotecnica", d: "Circuiti elettrici per i sistemi dei veicoli." },
  { t: "Informatica", d: "Software di diagnostica e gestione dati." },
  { t: "Italiano & comunicazione", d: "Linguaggio nei rapporti con colleghi e clienti." },
  { t: "Matematica", d: "Logica per analisi dei dati diagnostici." },
  { t: "Diritto & normative", d: "Regolamenti del settore automotive." },
];

function Valutazione() {
  return (
    <Page>
      <PageHero
        number="05"
        eyebrow="Capitolo quinto · Conclusioni"
        title={<>Un bilancio<br/><em className="text-rust">consapevole</em>.</>}
        lead="Il percorso si è rivelato formativo, coerente con gli obiettivi previsti e rilevante per la crescita personale e professionale. Segue una riflessione critica sui risultati conseguiti."
      />

      <Section>
        <Highlight title="Valutazione complessiva">
          L'esperienza FSL è stata <em>molto positiva e profondamente formativa</em>:
          ha arricchito significativamente il mio percorso di studi e mi ha preparato
          a entrare nel mondo del lavoro con maggiore consapevolezza.
        </Highlight>
      </Section>

      <Section number="05.1" eyebrow="Aspetti positivi" title={<>I sei elementi<br/>più <em>significativi</em>.</>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {positivi.map((s, i) => <Card key={s.t} i={i} title={s.t}>{s.d}</Card>)}
        </div>
      </Section>

      <Section number="05.2" eyebrow="Criticità & superamento" title={<>Le difficoltà<br/>e il loro <em>superamento</em>.</>}>
        <div className="grid md:grid-cols-2 gap-10">
          <Reveal>
            <h3 className="font-serif text-3xl mb-4">Sfide incontrate</h3>
            <ul className="space-y-2 text-ink/80">
              {["Adattamento ai ritmi professionali","Terminologia tecnica specifica","Applicazione di concetti teorici","Comunicazione con esperti","Gestione dello stress","Autonomia sotto supervisione"].map(s => (
                <li key={s} className="flex gap-3"><span className="text-rust">—</span>{s}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-serif text-3xl mb-4">Come le ho superate</h3>
            <ul className="space-y-2 text-ink/80">
              {["Studio sistematico della documentazione","Pratica continuativa","Dialogo aperto con il tutor","Apertura al feedback","Perseveranza","Ricerca attiva di comprensione"].map(s => (
                <li key={s} className="flex gap-3"><span className="text-accent">—</span>{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section number="05.3" eyebrow="Teoria & pratica" title={<>Le discipline scolastiche,<br/><em>applicate</em>.</>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {discipline.map((s, i) => <Card key={s.t} i={i} title={s.t}>{s.d}</Card>)}
        </div>
      </Section>

      <Section number="05.4" eyebrow="Conclusione" title={<>Considerazioni finali<br/>e <em>ringraziamenti</em>.</>}>
        <Reveal>
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-8 md:col-start-3 space-y-6 font-serif text-2xl md:text-3xl leading-snug">
              <p>
                Nell'arco del percorso è stato possibile comprendere il funzionamento
                effettivo di un'azienda del settore, applicare le conoscenze teoriche
                in contesto operativo, sviluppare competenze tecniche specifiche e
                consolidare <em>soft skills essenziali</em>.
              </p>
              <p className="text-ink/70">
                La Formazione Sul Lavoro ha rappresentato un effettivo <em>raccordo</em>
                tra il sistema scolastico e il mondo professionale, rendendo
                la transizione verso il lavoro un processo graduale, informato e consapevole.
              </p>
              <p className="text-base text-ink/60 italic font-sans">
                Si ringraziano il Centro Revisione Flegreo S.r.l. per l'opportunità
                offerta, il tutor aziendale per la costante supervisione, l'istituto
                scolastico per il coordinamento e l'intero team per la disponibilità
                dimostrata durante l'intero periodo.
              </p>
              <div className="pt-6 border-t border-accent inline-block">
                <span className="label text-ink/60">Fine della relazione</span>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <PageNav prev={{ to: "/competenze", label: "Competenze" }} next={{ to: "/", label: "Torna all'indice" }} />
    </Page>
  );
}