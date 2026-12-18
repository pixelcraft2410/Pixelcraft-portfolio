import { studioConfig } from '../config/studioConfig';
import { useReveal } from '../hooks/useReveal';

export function About() {
  const [aboutRef, aboutVisible] = useReveal();

  return (
    <section id="about" className="relative py-20 text-white sm:py-28">
      <div className="mx-auto max-w-container px-5 sm:px-8">
        <div
          ref={aboutRef}
          className={`reveal grid gap-10 lg:grid-cols-12 lg:gap-12 ${
            aboutVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left narrative column */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-300">
              About PixelCraft Studio
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {studioConfig.about.headline}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-200">
              {studioConfig.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* 3-step studio workflow */}
            <div className="mt-9 border-t border-white/15 pt-8">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                How Working With Us Feels
              </p>
              <ol className="mt-5 space-y-4">
                {studioConfig.about.process.map((item) => (
                  <li
                    key={item.step}
                    className="glass-card-soft flex gap-4 rounded-2xl p-4"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 font-mono text-xs font-bold text-white">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right principles grid */}
          <div className="lg:col-span-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                Why Local Businesses Choose Us
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Simple communication, honest pricing, and designs built for real customers in
                Ahmedabad and Gandhinagar.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {studioConfig.about.principles.map((principle) => (
                  <div
                    key={principle.title}
                    className={`glass-card-soft rounded-2xl border p-5 ${principle.color}`}
                  >
                    <h3 className="font-display text-base font-bold text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {principle.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-4">
                <p className="text-xs leading-relaxed text-emerald-100">
                  <strong className="font-semibold text-white">Honest &amp; Transparent:</strong> We
                  are a student-led studio building real, practical digital solutions—no fake
                  awards, no inflated client numbers, and no hidden charges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
