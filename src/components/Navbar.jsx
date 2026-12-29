import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/clinicData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Left: Refined Doctor Branding */}
        <a
          href="/"
          onClick={() => setActiveHref('#home')}
          className="inline-flex items-center gap-3 shrink-0 group"
        >
          <img
            src="/clinic-logo.png"
            alt="Aastha Bone and Joint Clinic Logo"
            width={36}
            height={36}
            className="h-8 md:h-9 w-auto object-contain shrink-0"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-base md:text-lg font-semibold tracking-tight text-slate-900 group-hover:text-emerald-900 transition-colors whitespace-nowrap">
              Dr. Saurabh Agarwal
            </span>
            <span className="text-[10px] font-medium tracking-[0.14em] text-emerald-800 uppercase whitespace-nowrap">
              ORTHOPEDIC SURGEON
            </span>
          </div>
        </a>

        {/* Center / Right: Uncluttered Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                className={`relative py-1 whitespace-nowrap text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-emerald-900'
                    : 'text-slate-600 hover:text-emerald-900'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-emerald-900 transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservation"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-emerald-900 text-white hover:bg-emerald-800 px-5 py-2.5 text-sm font-medium transition-all shadow-sm whitespace-nowrap"
          >
            Book Appointment
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-700 hover:text-emerald-900 hover:bg-emerald-50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-gray-100 bg-white px-6 py-5 space-y-2"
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
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-900'
                    : 'text-slate-600 hover:text-emerald-900 hover:bg-emerald-50/60'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-3">
            <a
              href="#reservation"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full rounded-full bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-medium px-5 py-3 transition-all shadow-sm"
            >
              Book Appointment
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
