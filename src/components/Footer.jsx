export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <a
          href="/"
          className="inline-flex items-center gap-3 text-left hover:opacity-90 transition-opacity"
        >
          <img
            src="/clinic-logo.png"
            alt="Aastha Bone and Joint Clinic Logo"
            width={36}
            height={36}
            loading="lazy"
            className="h-9 w-auto object-contain rounded-lg shrink-0"
          />
          <div>
            <p className="text-sm font-semibold text-[#111827]">
              Dr. Saurabh Agarwal
            </p>
            <p className="text-xs text-[#4B5563]">
              DMR Hospital · Aastha Bone and Joint Clinic, Moradabad
            </p>
          </div>
        </a>

        <p className="text-xs text-[#6B7280] text-center sm:text-right">
          &copy; {currentYear} Dr. Saurabh Agarwal · Aastha Bone and Joint Clinic. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
