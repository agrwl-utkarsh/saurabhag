import { NAV_LINKS } from '../data/clinicData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold text-[#111827]">
            Aastha Bone and Joint Clinic · Dr. Saurabh Agarwal (MBBS, MS)
          </p>
          <p className="text-xs text-[#6B7280] mt-1">
            Orthopedic &amp; Joint Replacement Surgeon · Moradabad, Uttar Pradesh
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[#4B5563] hover:text-[#111827] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-[#6B7280]">
          &copy; {currentYear} Aastha Bone and Joint Clinic. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
