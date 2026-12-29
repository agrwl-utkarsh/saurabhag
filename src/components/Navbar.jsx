import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/clinicData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  return (
    <header className="sticky top-0 z-50 bg-[#169A62] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="/"
          onClick={() => setActiveHref('#home')}
          className="inline-flex items-center gap-2.5 text-base sm:text-[17px] font-semibold tracking-tight text-white hover:text-white/90 transition-colors whitespace-nowrap"
        >
          <img
            src="/clinic-logo.png"
            alt="Aastha Bone and Joint Clinic Logo"
            width={40}
            height={40}
            className="h-8 sm:h-9 lg:h-10 w-auto object-contain rounded-lg bg-white/95 p-0.5 shrink-0"
          />
          <span>Aastha Bone &amp; Joint Clinic</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1.5">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'text-white/85 hover:bg-white/15 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#reservation"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-white hover:bg-[#EDF6F1] text-[#128252] text-sm font-semibold px-5 py-2 transition-colors whitespace-nowrap"
          >
            Book Appointment
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-white hover:bg-white/15 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/15 bg-[#128252] px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveHref(link.href);
                  setMobileOpen(false);
                }}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'text-white/85 hover:text-white hover:bg-white/15'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-2">
            <a
              href="#reservation"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full rounded-full bg-white hover:bg-[#EDF6F1] text-[#128252] text-sm font-semibold px-5 py-3 transition-colors"
            >
              Book Appointment
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
