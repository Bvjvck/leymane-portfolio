import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featured, projects, smallProjects } from "../data/content";
import { Reveal, PictureOrPlaceholder } from "./ui";

export default function Projects() {
  return (
    <section id="projets" className="py-24 container-page sm:py-28">
      <Reveal>
        <p className="mb-3 eyebrow">// projets</p>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <h2 className="heading">Mes réalisations</h2>
          <p className="max-w-md text-base leading-relaxed text-muted">
            Des produits conçus de A à Z, du schéma de base de données au
            déploiement en production.
          </p>
        </div>
      </Reveal>

      <Featured />

      <div className="grid gap-6 mt-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal
            key={p.id}
            as="article"
            delay={(i % 2) * 0.08}
            className="flex flex-col overflow-hidden transition-transform bg-white border group rounded-3xl border-line hover:-translate-y-1"
          >
            <div className={`aspect-[16/10] ${p.tint}`}>
              <PictureOrPlaceholder
                src={p.image}
                alt={`Capture d'écran de ${p.title}`}
                label={`Capture ${p.title}`}
              />
            </div>
            <div className="flex flex-col flex-1 gap-3 p-6 sm:p-7">
              <p className="font-mono text-xs text-subtle">{p.tag}</p>
              <h3 className="text-[28px] font-bold font-display">{p.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">
                {p.description}
              </p>
              <p className="text-[13px] text-subtle">{p.stack.join(" · ")}</p>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-2 mt-auto text-[15px] font-semibold text-accent hover:text-accent-dark"
                >
                  Voir le projet <ArrowUpRight size={16} />
                  <span className="sr-only"> {p.title} (nouvel onglet)</span>
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      {smallProjects.map((p) => (
        <Reveal
          key={p.id}
          as="article"
          className="flex flex-wrap items-center py-6 mt-6 bg-white border gap-x-7 gap-y-3 px-7 rounded-3xl border-line"
        >
          <p className="font-mono text-xs text-subtle">{p.tag}</p>
          <h3 className="text-2xl font-bold font-display">{p.title}</h3>
          <p className="flex-[1_1_320px] text-[15px] leading-relaxed text-muted">
            {p.description}
          </p>
        </Reveal>
      ))}
    </section>
  );
}

function Featured() {
  const f = featured;
  return (
    <Reveal
      as="article"
      className="flex flex-wrap items-center gap-10 p-7 text-white sm:p-10 bg-ink rounded-[28px]"
    >
      <div className="flex flex-col gap-4 flex-[1_1_380px] min-w-0">
        <div className="flex flex-wrap gap-2">
          {f.badges.map((b) => (
            <span
              key={b}
              className="px-2.5 py-1.5 font-mono text-xs rounded-lg bg-[#2A2540] text-[#CFC7FF]"
            >
              {b}
            </span>
          ))}
        </div>
        <h3 className="font-display font-bold text-3xl sm:text-[40px] leading-[1.05]">
          {f.title}
        </h3>
        <p className="text-base leading-[1.65] text-haze">{f.description}</p>
        <ul className="flex flex-col gap-2 text-[15px] text-[#E6E2F2]">
          {f.points.map((pt) => (
            <li key={pt} className="flex gap-2">
              <ArrowRight
                size={16}
                className="flex-none mt-1 text-accent-soft"
                aria-hidden="true"
              />
              {pt}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {f.stack.map((s) => (
            <span
              key={s}
              className="px-3 py-1.5 text-[13px] border rounded-full border-[#3A3452]"
            >
              {s}
            </span>
          ))}
        </div>
        {f.link && (
          <a
            href={f.link}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start mt-2 btn-accent"
          >
            Voir le projet <ArrowUpRight size={16} />
          </a>
        )}
      </div>

      {/* Aperçu du widget de chat */}
      <div
        aria-hidden="true"
        className="flex-[1_1_320px] max-w-[440px] mx-auto overflow-hidden bg-white text-ink rounded-[22px] shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
      >
        <div className="flex items-center gap-2.5 px-4 py-3.5 text-white bg-accent">
          <span className="flex items-center justify-center text-[13px] font-bold bg-white rounded-full w-[30px] h-[30px] text-accent">
            E
          </span>
          <div>
            <p className="text-sm font-semibold">Assistant ESTM</p>
            <p className="text-xs opacity-85">En ligne</p>
          </div>
        </div>
        <div className="flex flex-col gap-2.5 p-4 text-sm leading-[1.45] bg-[#F6F5FA]">
          <p className="self-end max-w-[78%] px-3.5 py-2.5 text-white bg-accent rounded-[16px_16px_4px_16px]">
            {f.chat.question}
          </p>
          <p className="self-start max-w-[85%] px-3.5 py-2.5 bg-white border border-line rounded-[16px_16px_16px_4px]">
            {f.chat.answer}
          </p>
          <p className="self-start font-mono text-[11px] text-subtle">
            {f.chat.source}
          </p>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-3 border-t border-line">
          <span className="flex-1 px-3 py-2.5 text-sm rounded-[10px] text-[#6B6680] bg-[#F6F5FA]">
            Posez votre question…
          </span>
          <span className="flex items-center justify-center w-[38px] h-[38px] rounded-[10px] bg-accent text-white">
            <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </Reveal>
  );
}
