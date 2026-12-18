import { ArrowUpRight } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { BrandMark } from './BrandMark';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/15 bg-midnight-950/75 text-slate-300 backdrop-blur-xl">
      <div className="mx-auto max-w-container px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="PixelCraft Studio — Back to top">
              <BrandMark light />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {studioConfig.brand.tagline} {studioConfig.brand.shortBio}
            </p>
            <p className="mt-4 font-mono text-xs text-cyan-300">
              {studioConfig.brand.city}, {studioConfig.brand.state}
            </p>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-slate-400">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              {studioConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured student projects */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-slate-400">
              Projects
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {studioConfig.portfolio.liveProjects.map((project) => (
                <li key={project.id}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-cyan-300"
                  >
                    <span>{project.title.split(' — ')[0]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social link placeholders */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-slate-400">
              Social &amp; Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {studioConfig.socials.map((social) => (
                <li key={social.id} className="flex items-center gap-2">
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-cyan-300"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                  {social.isPlaceholder && (
                    <span className="font-mono text-[10px] text-amber-300/90">(Placeholder)</span>
                  )}
                </li>
              ))}
              <li className="pt-1 font-mono text-xs text-slate-300">
                {studioConfig.contact.email}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {studioConfig.brand.name}. All rights reserved.
          </p>
          <p>Student-led digital studio — Ahmedabad &amp; Gandhinagar.</p>
        </div>
      </div>
    </footer>
  );
}
