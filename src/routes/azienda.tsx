import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHero, Section, Reveal, Highlight, Card, PageNav } from "@/components/site/Page";

export const Route = createFileRoute("/azienda")({
  head: () => ({
    meta: [
      { title: "L'Azienda · Centro Revisione Flegreo" },
      { name: "description", content: "Centro Revisione Flegreo S.r.l. — officina e centro revisioni autorizzato a Pozzuoli (NA)." },
    ],
  }),
  component: Azienda,
});

const servizi = [
  { t: "Revisioni Periodiche", d: "Revisione obbligatoria per automobili, motociclette, tricicli e quadricicli, in conformità alle normative sulla sicurezza stradale." },
  { t: "Tagliandi & Manutenzione", d: "Manutenzione programmata di auto e moto: controlli e interventi per garantire l'efficienza nel tempo." },
  { t: "Climatizzazione", d: "Servizio di ricarica dell'aria condizionata, integrato nelle manutenzioni periodiche." },
  { t: "Servizi Complementari", d: "Prelievo e riconsegna del veicolo a domicilio, per la massima comodità del cliente." },
];

const ambiente = [
  { t: "Tecnologia moderna", d: "Software e strumenti informatici avanzati per diagnosi automatizzata e gestione." },
  { t: "Attrezzature specializzate", d: "Macchinari tecnici per controllo e manutenzione dei veicoli." },
  { t: "Personale qualificato", d: "Team di professionisti automotive con competenze approfondite." },
  { t: "Normative di sicurezza", d: "Procedure rigorose conformi alle normative vigenti." },
  { t: "Organizzazione efficiente", d: "Struttura ben definita, ruoli chiari, processi ottimizzati." },
  { t: "Approccio cliente", d: "Focalizzazione sulla qualità del servizio e sulla soddisfazione." },
];

const flusso = [
  ["Accettazione", "Registrazione dati cliente e veicolo nel sistema."],
  ["Ispezione preliminare", "Valutazione iniziale dello stato del mezzo."],
  ["Diagnosi informatizzata", "Software dedicati per identificare anomalie."],
  ["Controllo manuale", "Verifica fisica dei componenti critici."],
  ["Elaborazione risultati", "Registrazione su documentazione ufficiale."],
  ["Comunicazione cliente", "Esito della revisione e consigli pratici."],
  ["Riconsegna", "Rilascio del veicolo con certificazione."],
];

function Azienda() {
  return (
    <Page>
      <PageHero
        number="01"
        eyebrow="Capitolo primo · L'Azienda"
        title={<>Centro Revisione<br/><em className="text-rust">Flegreo</em> S.r.l.</>}
        lead="Officina e centro revisioni autorizzato dalla Motorizzazione Civile, con sede a Pozzuoli (NA). Un punto di riferimento del territorio per manutenzione e revisione veicoli."
      />

      <Section number="01.1" eyebrow="Servizi offerti" title={<>Quattro fronti, una <em>cura</em><br/>per ogni veicolo.</>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {servizi.map((s, i) => <Card key={s.t} i={i} title={s.t}>{s.d}</Card>)}
        </div>
      </Section>

      <Section number="01.2" eyebrow="Attività principale" title={<>Revisioni e<br/>manutenzione preventiva.</>}>
        <div className="grid md:grid-cols-2 gap-10">
          <Reveal>
            <h3 className="font-serif text-3xl mb-4">Revisioni obbligatorie</h3>
            <p className="text-ink/75 leading-relaxed mb-4">
              Controllo previsto per legge che verifica la conformità del veicolo
              alle normative sulla sicurezza stradale.
            </p>
            <ul className="space-y-2 text-ink/80">
              {["Controllo dei freni","Verifica delle luci","Ispezione pneumatici","Controllo emissioni","Verifica struttura"].map(s => (
                <li key={s} className="flex gap-3"><span className="text-accent">—</span>{s}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-serif text-3xl mb-4">Manutenzione preventiva</h3>
            <p className="text-ink/75 leading-relaxed mb-4">
              Servizi programmati per preservare funzionalità e sicurezza del veicolo
              nel tempo.
            </p>
            <ul className="space-y-2 text-ink/80">
              {["Cambio olio e filtri","Controllo batteria","Ispezione cinghie","Verifica liquidi","Manutenzione climatizzazione"].map(s => (
                <li key={s} className="flex gap-3"><span className="text-accent">—</span>{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section number="01.3" eyebrow="Ambiente lavorativo" title={<>Un ecosistema<br/><em>professionale</em>.</>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ambiente.map((s, i) => <Card key={s.t} i={i} title={s.t}>{s.d}</Card>)}
        </div>
      </Section>

      <Section number="01.4" eyebrow="Processi & procedure" title={<>Un flusso<br/>di lavoro <em>tipico</em>.</>}>
        <div className="border-t border-ink/20">
          {flusso.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.04}>
              <div className="grid grid-cols-12 gap-4 items-baseline border-b border-ink/15 py-6">
                <span className="col-span-2 num-display text-3xl text-accent">{String(i+1).padStart(2,"0")}</span>
                <span className="col-span-10 md:col-span-4 font-serif text-2xl">{t}</span>
                <span className="col-span-12 md:col-span-6 text-ink/70">{d}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <Highlight title="Qualità">
          Tutti i processi sono volti a garantire la massima qualità dei servizi
          e l'affidabilità delle diagnosi, nel rispetto della normativa vigente
          e degli standard professionali del settore.
        </Highlight>
      </Section>

      <PageNav next={{ to: "/esperienza", label: "L'Esperienza" }} />
    </Page>
  );
}