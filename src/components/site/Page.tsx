import { motion } from "framer-motion";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Link } from "@tanstack/react-router";

export function Page({ children }: { children: React.ReactNode }) {
  return (
    <div className="grain min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({
  number,
  eyebrow,
  title,
  lead,
}: {
  number: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
}) {
  return (
    <section className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-16 md:pt-24 pb-20">
      <div className="grid md:grid-cols-12 gap-8 items-end">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2"
        >
          <div className="num-display text-7xl md:text-8xl text-accent">{number}</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-10"
        >
          <div className="label text-ink/60 mb-4">{eyebrow}</div>
          <h1 className="display text-5xl md:text-7xl lg:text-8xl">{title}</h1>
          {lead && <p className="mt-8 max-w-2xl text-lg md:text-xl text-ink/70 leading-relaxed">{lead}</p>}
        </motion.div>
      </div>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="origin-left mt-16 h-px bg-ink/20"
      />
    </section>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  number,
  eyebrow,
  title,
  children,
}: {
  number?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[1400px] px-5 md:px-10 py-16 md:py-24">
      {(eyebrow || title) && (
        <Reveal className="grid md:grid-cols-12 gap-8 mb-12 md:mb-16 items-baseline">
          <div className="md:col-span-4 flex items-baseline gap-4">
            {number && <span className="num-display text-4xl text-accent">{number}</span>}
            {eyebrow && <span className="label text-ink/60">{eyebrow}</span>}
          </div>
          {title && <h2 className="md:col-span-8 display text-3xl md:text-5xl">{title}</h2>}
        </Reveal>
      )}
      {children}
    </section>
  );
}

export function Highlight({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <div className="relative bg-ink text-paper p-8 md:p-10 my-8">
        <span className="absolute -top-3 left-8 bg-accent text-ink label px-3 py-1">{title}</span>
        <div className="font-serif text-xl md:text-2xl leading-relaxed">{children}</div>
      </div>
    </Reveal>
  );
}

export function Card({
  i,
  title,
  children,
}: {
  i: number;
  title: string;
  children: React.ReactNode;
}) {
  const n = String(i + 1).padStart(2, "0");
  return (
    <Reveal delay={i * 0.05}>
      <div className="group relative h-full bg-paper border border-ink/15 p-7 transition-all duration-500 hover:bg-ink hover:text-paper hover:border-ink">
        <div className="flex items-baseline justify-between mb-6">
          <span className="label text-ink/40 group-hover:text-paper/50">{n}</span>
          <span className="block w-2 h-2 rounded-full bg-accent" />
        </div>
        <h3 className="font-serif text-2xl mb-4 leading-tight">{title}</h3>
        <div className="text-sm leading-relaxed text-ink/75 group-hover:text-paper/80 space-y-2">{children}</div>
      </div>
    </Reveal>
  );
}

export function PageNav({
  prev,
  next,
}: {
  prev?: { to: string; label: string };
  next?: { to: string; label: string };
}) {
  return (
    <section className="mx-auto max-w-[1400px] px-5 md:px-10 py-20 grid md:grid-cols-2 gap-6 border-t border-ink/15 mt-10">
      {prev ? (
        <Link to={prev.to} className="group block p-8 border border-ink/15 hover:bg-ink hover:text-paper transition-all">
          <div className="label text-ink/50 group-hover:text-paper/60">← Capitolo precedente</div>
          <div className="font-serif text-3xl mt-2">{prev.label}</div>
        </Link>
      ) : <div />}
      {next ? (
        <Link to={next.to} className="group block p-8 border border-ink/15 hover:bg-accent hover:text-ink transition-all md:text-right">
          <div className="label text-ink/50">Capitolo successivo →</div>
          <div className="font-serif text-3xl mt-2">{next.label}</div>
        </Link>
      ) : <div />}
    </section>
  );
}