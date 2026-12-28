import { useState } from 'react';
import { SERVICE_CATEGORIES, SERVICES_DATA } from '../data/clinicData';

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.category === activeCategory);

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
          {/* Pill-shaped Category Tabs */}
          <div
            role="tablist"
            aria-label="Orthopedic service categories"
            className="flex flex-wrap items-center justify-center gap-2 mb-6"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#169A62] text-white'
                      : 'bg-transparent text-[#4B5563] hover:text-[#111827] hover:bg-white/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Crisp White Inner Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredServices.map((service) => (
              <div
                key={service.name}
                className="bg-white rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[11px] font-medium text-[#169A62] bg-[#169A62]/10 rounded-full px-2.5 py-0.5 mb-3">
                    {service.category}
                  </span>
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
