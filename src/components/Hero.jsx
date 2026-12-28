import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-20 pt-14 pb-10 sm:pt-20 sm:pb-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-[#F1F2EE] px-4 py-1.5 text-xs sm:text-sm font-medium text-[#4B5563] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#169A62]" aria-hidden="true" />
          Orthopedic &amp; Joint Replacement Care · Moradabad
        </p>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#111827] leading-[1.15]">
          Dr. Saurabh Agarwal — Orthopedic Surgeon in Moradabad
        </h1>

        <p className="mt-5 text-base sm:text-lg text-[#4B5563] max-w-2xl mx-auto leading-relaxed">
          MBBS, MS (Orthopedics), IMS BHU · Johnson &amp; Johnson Fellowship · Ex-Consultant, Apollo Hospital · 25+ Years of Experience
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href="#reservation"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#169A62] hover:bg-[#128252] text-white text-sm sm:text-base font-medium px-7 py-3.5 transition-colors"
          >
            Book Appointment
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#F1F2EE] hover:bg-[#E7E8E3] text-[#111827] text-sm sm:text-base font-medium px-7 py-3.5 transition-colors"
          >
            View Services
          </a>
        </div>
      </div>
    </section>
  );
}
