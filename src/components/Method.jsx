import { method } from '../data/content'
import { SectionHeading } from './ui'

// Grand écran : la section se fige et les étapes se remplacent une à une.
// Téléphone : grille simple.
export default function Method() {
  return (
    <section id="methode" data-steps className="relative text-white bg-ink">
      <div data-scene-inner className="w-full py-20 container-page sm:py-24">
        <SectionHeading eyebrow="// méthode" title="Comment je travaille" dark className="mb-12" />

        {/* Rail de progression (scène uniquement) */}
        <div data-step-rail aria-hidden="true" className="relative mb-12">
          <div className="absolute left-0 right-0 h-0.5 -translate-y-1/2 top-1/2 bg-white/10" />
          <div data-step-fill className="absolute left-0 right-0 h-0.5 -translate-y-1/2 origin-left scale-x-0 top-1/2 bg-accent-soft" />
          <div className="relative flex justify-between">
            {method.map((m, i) => (
              <span
                key={m.title}
                data-step-dot
                className="flex items-center justify-center w-10 h-10 font-mono text-xs transition-colors border rounded-full bg-ink border-white/20 text-white/50"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
            ))}
          </div>
        </div>

        <ol data-step-board className="list-none">
          {method.map((m, i) => (
            <li key={m.title} data-step className="flex flex-col gap-4">
              <span data-step-num className="font-mono text-[13px] text-lilac">
                Étape {String(i + 1).padStart(2, '0')} / {String(method.length).padStart(2, '0')}
              </span>
              <span className="block overflow-hidden">
                <h3 data-step-title className="font-display font-bold leading-[0.95] text-5xl lg:text-[110px]">
                  {m.title}
                </h3>
              </span>
              <p data-step-text className="max-w-xl text-lg leading-relaxed text-haze">
                {m.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
