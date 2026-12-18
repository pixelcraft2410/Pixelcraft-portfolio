import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl, studioConfig } from '../config/studioConfig';

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-14 text-white sm:pb-24 sm:pt-20 lg:pt-24"
    >
      <div className="mx-auto max-w-container px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Clear, plain-language value proposition */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>Serving {studioConfig.contact.serviceArea}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Websites That{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-300 bg-clip-text text-transparent">
                Build Your Business.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              PixelCraft Studio is a student-led digital studio helping local businesses, salons,
              coaching institutes, and gyms in Ahmedabad and Gandhinagar look professional
              online—with clear, mobile-friendly websites, landing pages, and colorful Canva
              promotional designs.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                View Our Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Get a Quote
              </a>
            </div>

            {/* Direct WhatsApp option */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-emerald-300 transition-colors hover:text-emerald-200"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  WhatsApp Enquiry ({studioConfig.contact.whatsappDisplay}
                  {studioConfig.contact.isWhatsappPlaceholder ? ' — Placeholder' : ''})
                </span>
              </a>
              <span className="hidden h-3 w-px bg-white/20 sm:inline-block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                Easy-to-read websites + Canva graphics
              </span>
            </div>
          </div>

          {/* Right column: Colorful Glassmorphic Project Preview Card */}
          <aside aria-label="Studio showcase preview" className="lg:col-span-5">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-cyan-400/20 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-violet-500/20 blur-2xl"
              />

              <div className="relative">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                      Live Student Builds
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Explore Real Working Projects
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] text-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    Live Links
                  </span>
                </div>

                {/* Live screenshot preview thumbs inside glass card */}
                <div className="mt-5 space-y-3.5">
                  {studioConfig.portfolio.liveProjects.map((project, idx) => (
                    <a
                      key={project.id}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.06] p-3 transition-all hover:border-cyan-400/50 hover:bg-white/[0.12]"
                    >
                      <img
                        src={
                          idx === 0
                            ? project.screenshots[1].src
                            : project.screenshots[3].src
                        }
                        alt={`${project.title} preview`}
                        className="h-16 w-20 shrink-0 rounded-xl border border-white/15 object-cover object-top"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate font-display text-sm font-bold text-white group-hover:text-cyan-300">
                            {project.title}
                          </p>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-slate-300">
                          {project.category}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Clear What-We-Build Summary */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/15 pt-4 text-xs">
                  <div className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5">
                    <p className="font-semibold text-cyan-200">Websites &amp; Landing Pages</p>
                    <p className="mt-0.5 text-slate-300">Mobile-first &amp; fast</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5">
                    <p className="font-semibold text-violet-200">Canva Promo Designs</p>
                    <p className="mt-0.5 text-slate-300">Social posts &amp; flyers</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
