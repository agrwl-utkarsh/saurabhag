import { SERVICES_DATA } from '../data/clinicData';

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 py-10 sm:py-16 px-4 sm:px-6 lg:px-8"
      aria-labelledby="services-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#169A62] mb-2">
            Treatments &amp; Procedures
          </p>
          <h2
            id="services-heading"
            className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111827]"
          >
            Specialized Orthopedic Care
          </h2>
        </div>

        <div className="bg-[#F1F2EE] rounded-2xl p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.name}
                className="bg-white rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-semibold text-[#111827] mb-1.5">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
