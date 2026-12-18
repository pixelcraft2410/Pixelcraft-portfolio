import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Info,
  Layers,
  ArrowRight,
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { useReveal } from '../hooks/useReveal';

function ScreenshotLightbox({ modalState, onClose, onNavigate }) {
  useEffect(() => {
    if (!modalState) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate(-1);
      if (e.key === 'ArrowRight') onNavigate(1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [modalState, onClose, onNavigate]);

  if (!modalState) return null;

  const { projectTitle, screenshots, index } = modalState;
  const active = screenshots[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} — ${active.title}`}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-midnight-950/90 p-4 backdrop-blur-xl sm:p-8"
      onClick={onClose}
    >
      <div
        className="glass-panel relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
              {projectTitle} • Screen {index + 1} of {screenshots.length}
            </p>
            <h3 className="truncate font-display text-base font-bold text-white sm:text-lg">
              {active.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot preview"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image viewport */}
        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-black/40 p-4 sm:p-6">
          <img
            src={active.src}
            alt={`${projectTitle} — ${active.title}`}
            className="max-h-[64vh] w-auto rounded-xl border border-white/15 object-contain shadow-2xl"
          />

          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate(-1)}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-midnight-950/80 p-2.5 text-white backdrop-blur-md transition-colors hover:bg-brand-600 sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(1)}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-midnight-950/80 p-2.5 text-white backdrop-blur-md transition-colors hover:bg-brand-600 sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption bar */}
        <div className="border-t border-white/15 bg-midnight-950/70 px-5 py-4 sm:px-6">
          <p className="text-sm leading-relaxed text-slate-200">{active.caption}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Gallery for KisanX (3 portrait mobile screens) and TrackBus Pro (4 landscape screens).
 */
function ProjectGallery({ project, onOpenLightbox }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = project.screenshots[activeIndex];
  const isPortrait = project.orientation === 'portrait';

  if (isPortrait) {
    return (
      <div className="space-y-4">
        {/* Show all 3 mobile screens side-by-side on desktop/tablet, and easy tap zoom */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => onOpenLightbox(project.title, project.screenshots, idx)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-midnight-950/60 text-left transition-all hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-xl hover:shadow-emerald-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-slate-900">
                <img
                  src={shot.src}
                  alt={`${project.title} — ${shot.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-lg border border-white/25 bg-midnight-950/75 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-md opacity-90 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  Zoom
                </span>
              </div>
              <div className="flex-1 p-3.5">
                <p className="font-display text-xs font-bold text-white sm:text-sm">{shot.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{shot.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Landscape desktop dashboard gallery (TrackBus Pro — 4 screenshots)
  return (
    <div className="space-y-4">
      {/* Main featured screenshot frame */}
      <div className="overflow-hidden rounded-2xl border border-white/20 bg-midnight-950/75 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-[11px] text-slate-300">{current.title}</span>
          </div>
          <button
            type="button"
            onClick={() => onOpenLightbox(project.title, project.screenshots, activeIndex)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            Full Screen
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpenLightbox(project.title, project.screenshots, activeIndex)}
          className="group relative block w-full overflow-hidden bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          aria-label={`Open full screen view for ${current.title}`}
        >
          <img
            src={current.src}
            alt={`${project.title} — ${current.title}`}
            className="aspect-[16/9] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </button>

        <div className="border-t border-white/10 bg-midnight-950/80 px-4 py-3 sm:px-5">
          <p className="text-sm leading-relaxed text-slate-200">{current.caption}</p>
        </div>
      </div>

      {/* 4-Screen clickable switcher thumbnails */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {project.screenshots.map((shot, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={shot.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group overflow-hidden rounded-xl border text-left transition-all ${
                isSelected
                  ? 'border-amber-400 bg-amber-500/15 ring-2 ring-amber-400/40'
                  : 'border-white/15 bg-white/[0.05] hover:border-white/35 hover:bg-white/10'
              }`}
            >
              <img
                src={shot.src}
                alt={shot.title}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-top"
              />
              <div className="px-2.5 py-2">
                <p
                  className={`truncate text-xs font-semibold ${
                    isSelected ? 'text-amber-200' : 'text-slate-200'
                  }`}
                >
                  {shot.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Portfolio({ onSelectService }) {
  const [headerRef, headerVisible] = useReveal();
  const [projectsRef, projectsVisible] = useReveal();
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (projectTitle, screenshots, index) => {
    setLightbox({ projectTitle, screenshots, index });
  };

  const navigateLightbox = (delta) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.screenshots.length;
      const nextIndex = (prev.index + delta + total) % total;
      return { ...prev, index: nextIndex };
    });
  };

  return (
    <section id="work" className="relative py-20 text-white sm:py-28">
      <div className="mx-auto max-w-container px-5 sm:px-8">
        {/* Header + Transparency Note */}
        <div
          ref={headerRef}
          className={`reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-300">
              Our Work &amp; Real Screenshots
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              See how our websites work in real life.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Click any screenshot below to zoom in and read how each screen helps everyday users.
            </p>
          </div>

          <div className="glass-card-soft flex items-start gap-2.5 rounded-2xl border-cyan-400/30 px-4 py-3.5 text-xs leading-relaxed text-slate-200 lg:max-w-md">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-white">Transparency Note:</strong> KisanX and
              TrackBus Pro are self-initiated <strong>student/personal projects</strong> built to
              demonstrate real web engineering—not paid client commissions.
            </p>
          </div>
        </div>

        {/* Full-width glassmorphic showcases for KisanX (3 SS) & TrackBus Pro (4 SS) */}
        <div
          ref={projectsRef}
          className={`reveal mt-12 space-y-12 ${projectsVisible ? 'is-visible' : ''}`}
        >
          {studioConfig.portfolio.liveProjects.map((project, idx) => (
            <article
              key={project.id}
              className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
            >
              {/* Soft colorful glass glow matching each project */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br ${project.accentGradient} blur-3xl`}
              />

              <div className="relative space-y-8">
                {/* Project Header & Plain-English Explanation */}
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-white">
                        Project 0{idx + 1} • {project.screenshots.length} Screenshots
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${project.badgeStyle}`}
                      >
                        {project.projectTypeLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-cyan-200">{project.category}</p>

                    <p className="mt-4 text-base leading-relaxed text-slate-200">
                      {project.plainSummary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:brightness-110"
                      >
                        <span>Open Live Website</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only"> (opens {project.title} in a new tab)</span>
                      </a>

                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs text-slate-200">
                        <Users className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                        For: {project.whoItHelps}
                      </span>
                    </div>
                  </div>

                  {/* Plain-English What Problem It Solves Box */}
                  <div className="glass-card-soft rounded-2xl p-5 lg:col-span-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                      Why It Is Useful
                    </p>
                    <ul className="mt-3.5 space-y-3">
                      {project.keyProblemsSolved.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-3.5">
                      {project.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Screenshot Showcase */}
                <ProjectGallery project={project} onOpenLightbox={openLightbox} />
              </div>
            </article>
          ))}
        </div>

        {/* Upcoming Salon & Coaching Demo Slots (No invented URLs or screenshots) */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-white">
                Upcoming Local Business Demo Slots
              </h3>
            </div>
            <p className="font-mono text-xs text-slate-300">
              Reserved concept spaces — URLs &amp; screenshots will be added once published
            </p>
          </div>

          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {studioConfig.portfolio.demoSlots.map((slot) => (
              <article
                key={slot.id}
                className={`glass-card-soft relative flex flex-col justify-between overflow-hidden rounded-3xl border border-dashed border-white/25 bg-gradient-to-br ${slot.accent} p-6 sm:p-7`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-slate-200">{slot.sector}</span>
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px] font-medium text-white">
                      {slot.statusLabel}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-xl font-bold text-white">{slot.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">{slot.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {slot.plannedModules.map((mod) => (
                      <span
                        key={mod}
                        className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs text-slate-100"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-white/15 pt-4">
                  <a
                    href="#contact"
                    onClick={() => onSelectService?.(slot.serviceOptionValue)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                  >
                    <span>Want a similar website for your business?</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <ScreenshotLightbox
        modalState={lightbox}
        onClose={() => setLightbox(null)}
        onNavigate={navigateLightbox}
      />
    </section>
  );
}
