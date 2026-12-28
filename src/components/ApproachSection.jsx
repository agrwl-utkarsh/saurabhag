import { APPROACH_STEPS } from '../data/clinicData';

export default function ApproachSection() {
  return (
    <section
      id="approach"
      className="scroll-mt-20 py-10 sm:py-16 px-4 sm:px-6 lg:px-8"
      aria-labelledby="approach-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#169A62] mb-2">
            Treatment Journey
          </p>
          <h2
            id="approach-heading"
            className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111827]"
          >
            A calm, step-by-step path to recovery
          </h2>
        </div>

        <div className="bg-[#F1F2EE] rounded-2xl p-4 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {APPROACH_STEPS.map((item) => (
              <div key={item.step} className="bg-white rounded-xl p-6 flex flex-col">
                <span className="w-9 h-9 rounded-full bg-[#169A62]/10 text-[#169A62] text-xs font-semibold inline-flex items-center justify-center mb-4">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#111827] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
