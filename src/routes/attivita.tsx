import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHero, Section, Reveal, Highlight, Card, PageNav } from "@/components/site/Page";

export const Route = createFileRoute("/attivita")({
  head: () => ({
    meta: [
      { title: "Attività Svolte · Relazione FSL" },
      { name: "description", content: "Mansioni osservate e partecipate: diagnosi, controllo, sicurezza." },
    ],
  }),
  component: Attivita,
});

const principali = [
  { t: "Software di diagnosi", d: "Strumenti informatici specializzati per la diagnosi automatizzata dei guasti." },
  { t: "Sistemi meccanici", d: "Analisi di motore, trasmissione, sospensioni e sistema frenante." },
  { t: "Sistemi elettronici", d: "Controllo dell'impianto elettrico e dei sistemi di bordo." },
  { t: "Procedure di controllo", d: "Procedure standardizzate di collaudo e revisione." },
  { t: "Supporto organizzativo", d: "Pianificazione, scheduling e gestione delle risorse." },
  { t: "Sicurezza", d: "Apprendimento e rispetto delle norme vigenti." },
];

const dettagli: { titolo: string; voci: string[] }[] = [
  { titolo: "Software & strumenti diagnostici", voci: ["Interfacciamento con i sistemi di diagnostica","Lettura e interpretazione dei codici di errore","Compilazione di rapporti diagnostici","Documentazione digitale dei risultati"] },
  { titolo: "Sistemi meccanici ed elettronici", voci: ["Sistema motore: verifiche e diagnostica","Sistema frenante: controllo usura","Sospensioni: ispezione stato","Impianto elettrico: continuità","Sicurezza: airbag, ABS, controllo trazione"] },
  { titolo: "Procedure di controllo", voci: ["Accettazione e registrazione del veicolo","Check-list di revisione","Prove funzionali su pista","Stesura documentazione ufficiale","Comunicazione al cliente"] },
  { titolo: "Organizzazione", voci: ["Scheduling appuntamenti","Preparazione materiale di lavoro","Organizzazione spazio operativo","Gestione documentazione","Coordinamento con il team"] },
  { titolo: "Sicurezza sul lavoro", voci: ["Utilizzo dei DPI","Posizionamento sicuro durante i lavori","Uso appropriato di attrezzi","Consapevolezza dei rischi","Rispetto della segnaletica"] },
];

const competenze = [
  { t: "Tecniche", d: "Sistemi meccanici ed elettronici, software diagnostici, dati tecnici." },
  { t: "Diagnostica", d: "Identificare problemi, analizzare dati, proporre soluzioni." },
  { t: "Sicurezza", d: "Comprensione rischi, DPI, comportamenti sicuri." },
  { t: "Documentazione", d: "Rapporti tecnici e standard amministrativi." },
  { t: "Tempo", d: "Pianificazione, rispetto dei tempi, efficienza." },
  { t: "Squadra", d: "Comunicazione professionale e rispetto dei ruoli." },
];

function Attivita() {
  return (
    <Page>
      <PageHero
        number="03"
        eyebrow="Capitolo terzo · Attività"
        title={<>Dall'<em className="text-rust">osservazione</em><br/>alla partecipazione operativa.</>}
        lead="Le attività sono state organizzate in modo progressivo, alternando fasi di osservazione strutturata, affiancamento al personale tecnico e partecipazione diretta alle procedure, sempre sotto la supervisione del tutor aziendale."
      />

      <Section>
        <Highlight title="Approccio">
          Una metodologia che ha permesso l'apprendimento graduale, partendo
          dall'osservazione per progredire verso la partecipazione attiva e responsabile.
        </Highlight>
      </Section>

      <Section number="03.1" eyebrow="Attività principali" title={<>Sei aree<br/>di <em>azione</em>.</>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {principali.map((s, i) => <Card key={s.t} i={i} title={s.t}>{s.d}</Card>)}
        </div>
      </Section>

      <Section number="03.2" eyebrow="Dettaglio attività" title={<>Le mansioni,<br/>nel <em>dettaglio</em>.</>}>
        <div className="space-y-12">
          {dettagli.map((d, i) => (
            <Reveal key={d.titolo} delay={i * 0.05}>
              <div className="grid md:grid-cols-12 gap-6 border-t border-ink/20 pt-8">
                <div className="md:col-span-4">
                  <span className="num-display text-4xl text-accent">{String(i+1).padStart(2,"0")}</span>
                  <h3 className="font-serif text-3xl mt-2">{d.titolo}</h3>
                </div>
                <ul className="md:col-span-8 space-y-2 text-ink/80 text-lg">
                  {d.voci.map(v => (
                    <li key={v} className="flex gap-3"><span className="text-accent shrink-0">—</span>{v}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section number="03.3" eyebrow="Competenze pratiche" title={<>Le competenze<br/>operative <em>acquisite</em>.</>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {competenze.map((s, i) => <Card key={s.t} i={i} title={s.t}>{s.d}</Card>)}
        </div>
        <Highlight title="Considerazione">
          Le criticità incontrate sono state affrontate come occasioni di apprendimento:
          il loro superamento, guidato dal tutor, ha consolidato in modo significativo
          le competenze tecniche e l'autonomia operativa.
        </Highlight>
      </Section>

      <PageNav prev={{ to: "/esperienza", label: "L'Esperienza" }} next={{ to: "/competenze", label: "Competenze" }} />
    </Page>
  );
}