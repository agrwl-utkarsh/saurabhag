import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-20 pt-8 pb-8 sm:pt-12 sm:pb-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto rounded-3xl bg-[#EDF6F1] border border-[#169A62]/15 px-6 py-12 sm:px-12 sm:py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#111827] leading-[1.15]">
            Dr. Saurabh Agarwal —{' '}
            <span className="text-[#169A62]">Orthopedic Surgeon in Moradabad</span>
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
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-white border border-[#169A62]/30 hover:bg-[#169A62]/10 text-[#128252] text-sm sm:text-base font-medium px-7 py-3.5 transition-colors"
            >
              View Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
