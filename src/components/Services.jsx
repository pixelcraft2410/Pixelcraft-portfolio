import { Code2, Palette, Check } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { useReveal } from '../hooks/useReveal';

const trackThemes = {
  '01': {
    Icon: Code2,
    badgeBg: 'from-blue-500 to-cyan-500',
    tagColor: 'text-cyan-300',
    checkBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30',
    glow: 'bg-blue-500/15',
  },
  '02': {
    Icon: Palette,
    badgeBg: 'from-violet-500 to-pink-500',
    tagColor: 'text-pink-300',
    checkBg: 'bg-pink-500/20 text-pink-300 border-pink-400/30',
    glow: 'bg-violet-500/15',
  },
};

export function Services() {
  const [headerRef, headerVisible] = useReveal();
  const [tracksRef, tracksVisible] = useReveal();

  return (
    <section id="services" className="relative py-20 text-white sm:py-28">
      <div className="mx-auto max-w-container px-5 sm:px-8">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`reveal max-w-2xl ${headerVisible ? 'is-visible' : ''}`}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-300">
            Services
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Websites and creative design made simple for your business.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Whether you need a fresh website people can read easily on their phones or promotional
            Canva posters for upcoming offers, everything is built around real customer enquiries.
          </p>
        </div>

        {/* Two colorful glassmorphic capability tracks */}
        <div
          ref={tracksRef}
          className={`reveal mt-12 grid gap-8 lg:grid-cols-2 ${tracksVisible ? 'is-visible' : ''}`}
        >
          {studioConfig.services.tracks.map((track) => {
            const theme = trackThemes[track.code] || trackThemes['01'];
            const Icon = theme.Icon;

            return (
              <article
                key={track.code}
                className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full ${theme.glow} blur-3xl`}
                />

                <div className="relative">
                  <div className="flex items-center gap-3.5 border-b border-white/15 pb-5">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.badgeBg} text-white shadow-lg`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span
                        className={`font-mono text-xs font-medium uppercase tracking-wider ${theme.tagColor}`}
                      >
                        {track.code} / {track.category}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-white">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                    {track.summary}
                  </p>

                  <ul className="mt-7 space-y-5">
                    {track.deliverables.map((item) => (
                      <li key={item.name} className="flex gap-3.5">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${theme.checkBg}`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-white">{item.name}</p>
                          <p className="mt-1 text-sm leading-relaxed text-slate-300">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Colorful Local Industries Glass Band */}
        <div className="glass-panel mt-12 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-white/15 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                Who We Help
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                Built for local businesses in Ahmedabad &amp; Gandhinagar
              </h3>
            </div>
            <p className="text-sm text-slate-300">
              Clear pages designed around walk-in visits &amp; WhatsApp enquiries
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {studioConfig.services.industries.map((industry) => (
              <div
                key={industry.name}
                className={`rounded-2xl border bg-gradient-to-br p-5 backdrop-blur-md ${industry.color}`}
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${industry.dot}`} aria-hidden="true" />
                  <h4 className="font-display text-sm font-bold text-white">{industry.name}</h4>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{industry.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
