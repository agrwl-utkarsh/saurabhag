import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_DATA } from '../data/clinicData';

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState('General');
  const [openIndex, setOpenIndex] = useState(0);

  const visibleFaqs = FAQ_DATA.filter((faq) => faq.category === activeCategory);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setOpenIndex(0);
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 py-10 sm:py-16 px-4 sm:px-6 lg:px-8"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#169A62] mb-2">
            FAQ&apos;s
          </p>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111827]"
          >
            Common questions about orthopedic care &amp; appointments
          </h2>
        </div>

        <div className="bg-[#F1F2EE] rounded-2xl p-4 sm:p-6">
          {/* Centered Pill Filter Tabs */}
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="flex flex-wrap items-center justify-center gap-2 mb-6"
          >
            {FAQ_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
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

          {/* Stacked Crisp White Accordion Cards */}
          <div className="space-y-3">
            {visibleFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="bg-white rounded-xl">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4 text-left cursor-pointer"
                  >
                    <span
                      className={`w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isOpen
                          ? 'bg-[#169A62] text-white'
                          : 'bg-[#F1F2EE] text-[#111827]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#111827] leading-snug pt-0.5">
                      {faq.question}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 pl-16 sm:pl-[68px]">
                      <p className="text-sm text-[#4B5563] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
