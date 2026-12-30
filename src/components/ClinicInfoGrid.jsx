import {
  Award,
  Building2,
  Check,
  Clock,
  GraduationCap,
  Stethoscope,
} from 'lucide-react';

const EXPECTATIONS = [
  'Comprehensive Evaluation',
  'Orthopedic Examination',
  'Accurate Diagnosis & Guidance',
  'Personalized Treatment Plan',
];

const CREDENTIALS = [
  {
    label: 'Education',
    value: 'MBBS & MS (Ortho), IMS BHU',
    icon: GraduationCap,
  },
  {
    label: 'Fellowship',
    value: 'Johnson & Johnson Fellowship',
    icon: Award,
  },
  {
    label: 'Experience',
    value: '25+ Years Clinical & Surgical',
    icon: Stethoscope,
  },
  {
    label: 'Past Role',
    value: 'Ex-Consultant, Apollo Hospital',
    icon: Building2,
  },
];

export default function ClinicInfoGrid() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-10 sm:py-16 px-4 sm:px-6 lg:px-8"
      aria-labelledby="clinic-info-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200/70 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#169A62] mb-3">
            ABOUT &amp; CONSULTATION TIMINGS
          </span>
          <h2
            id="clinic-info-heading"
            className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111827]"
          >
            Where &amp; when to consult Dr. Saurabh Agarwal
          </h2>
        </div>

        {/* Existing Gray Outer Wrapper Container */}
        <div className="bg-[#F1F2EE] rounded-2xl p-4 sm:p-6 space-y-6">
          {/* 1. About Dr. Saurabh Agarwal (White card, 2-Column Split) */}
          <div className="bg-white rounded-xl p-6 sm:p-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7">
                <h3 className="text-xl font-semibold text-[#111827] mb-3">
                  About Dr. Saurabh Agarwal
                </h3>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-6">
                  A senior Orthopedic &amp; Joint Replacement Surgeon in Moradabad with over 25
                  years of experience, Dr. Saurabh Agarwal consults at DMR Hospital during the day
                  and Aastha Bone and Joint Clinic in the evening—helping patients regain painless
                  mobility with clarity and evidence-based care.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EXPECTATIONS.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-[#111827]">
                      <span className="w-5 h-5 rounded-full bg-[#169A62]/10 text-[#169A62] inline-flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: 2x2 Credential Grid */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CREDENTIALS.map((cred) => {
                  const Icon = cred.icon;
                  return (
                    <div
                      key={cred.label}
                      className="bg-slate-50 border border-slate-200/70 rounded-xl p-4"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200/60 flex items-center justify-center text-[#169A62] mb-2.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {cred.label}
                      </p>
                      <p className="text-sm font-semibold text-[#111827] mt-0.5 leading-snug">
                        {cred.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Minimal 2-Column Practice Timings Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Card 1: DMR Hospital */}
            <div className="bg-white rounded-xl p-6 sm:p-7 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-[#169A62] shrink-0">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#111827]">DMR Hospital</h3>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2.5 mt-auto">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-[#111827]">Mon – Sat</span>
                  <span className="font-semibold text-[#169A62]">11:00 AM – 3:00 PM</span>
                </div>
              </div>
            </div>

            {/* Card 2: Aastha Bone and Joint Clinic */}
            <div className="bg-white rounded-xl p-6 sm:p-7 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-[#169A62] shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#111827]">
                  Aastha Bone and Joint Clinic
                </h3>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2.5 mt-auto">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-[#111827]">Mon – Sat</span>
                  <span className="font-semibold text-[#169A62]">6:00 PM – 9:00 PM</span>
                </div>
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-[#111827]">Sunday</span>
                  <span className="font-semibold text-[#169A62]">12:00 PM – 2:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
