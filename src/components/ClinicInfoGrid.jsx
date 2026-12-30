import {
  Award,
  Building2,
  Check,
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Stethoscope,
} from 'lucide-react';
import {
  CLINIC_EMAIL,
  CLINIC_HOURS,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_TEL,
} from '../config/clinic';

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
      className="scroll-mt-20 py-16 md:py-24 px-5 sm:px-8 lg:px-12"
      aria-labelledby="clinic-info-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* 1. Centered Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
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

        {/* 2. About Dr. Saurabh Agarwal (2-Column Split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-10 mb-10 border-b border-slate-200/80">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <h3 className="text-xl font-semibold text-[#111827] mb-3">
              About Dr. Saurabh Agarwal
            </h3>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-6">
              A senior Orthopedic &amp; Joint Replacement Surgeon in Moradabad with over 25 years of
              experience, Dr. Saurabh Agarwal consults at DMR Superspeciality Hospital during the
              day and Aastha Bone and Joint Clinic in the evening—helping patients regain painless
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

        {/* 3. Balanced 2-Column Location & Timings Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: DMR Superspeciality Hospital */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 flex flex-col h-full">
            {/* Row 1: Icon + Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-[#169A62]">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-medium text-[#128252] bg-emerald-50 rounded-full px-3 py-1">
                  24&times;7 Emergency
                </span>
                <span className="text-xs font-medium text-[#128252] bg-emerald-50 rounded-full px-3 py-1">
                  Daytime OPD
                </span>
              </div>
            </div>

            {/* Row 2: Title */}
            <h3 className="text-lg font-semibold text-[#111827] mb-4">
              DMR Superspeciality Hospital
            </h3>

            {/* Row 3: Tinted Timings Box */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2 mb-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-[#111827]">
                  Dr. Agarwal&apos;s OPD (Mon–Sat)
                </span>
                <span className="font-semibold text-[#169A62]">11:00 AM – 3:00 PM</span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-600">
                <span>Hospital Hours (Sun Closed)</span>
                <span className="font-medium text-slate-700">
                  11:00 AM – 11:00 PM (Emergency 24/7)
                </span>
              </div>
            </div>

            {/* Row 4: Address */}
            <div className="flex items-start gap-2 text-sm text-[#4B5563] mb-6">
              <MapPin className="w-4 h-4 text-[#169A62] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Pili Kothi, Near PMS School, Civil Lines, Moradabad – 244001</span>
            </div>

            {/* Row 5: Bottom Footer */}
            <div className="mt-auto pt-4 border-t border-slate-100 space-y-2">
              <p className="text-xs sm:text-sm text-[#4B5563]">
                <span className="font-medium text-[#111827]">Emergency:</span>{' '}
                <a
                  href="tel:05912411334"
                  className="font-medium text-[#111827] hover:text-[#169A62] transition-colors"
                >
                  0591–2411334
                </a>
                {', '}
                <a
                  href="tel:+917520435375"
                  className="font-medium text-[#111827] hover:text-[#169A62] transition-colors"
                >
                  +91 75204 35375
                </a>
              </p>
              <p className="text-xs font-medium text-[#128252]">
                Superspeciality &amp; Trauma Care &bull; Surgery &amp; Inpatient Care &bull; Spine &amp; Back Pain Support
              </p>
            </div>
          </div>

          {/* Card 2: Aastha Bone and Joint Clinic */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 flex flex-col h-full">
            {/* Row 1: Icon + Badge */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-[#169A62]">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xs font-medium text-[#128252] bg-emerald-50 rounded-full px-3 py-1">
                Evening &amp; Sunday Clinic
              </span>
            </div>

            {/* Row 2: Title */}
            <h3 className="text-lg font-semibold text-[#111827] mb-4">
              Aastha Bone and Joint Clinic
            </h3>

            {/* Row 3: Tinted Timings Box */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2 mb-4">
              {CLINIC_HOURS.map((slot) => (
                <div
                  key={slot.label}
                  className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
                >
                  <span className="font-medium text-[#111827]">{slot.label}</span>
                  <span className="font-semibold text-[#169A62]">{slot.time}</span>
                </div>
              ))}
            </div>

            {/* Row 4: Address */}
            <div className="flex items-start gap-2 text-sm text-[#4B5563] mb-6">
              <MapPin className="w-4 h-4 text-[#169A62] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Kanth Road, near Muskan Nursing Home / Old MDA Office, Ashiyana Colony, Moradabad – 244001
              </span>
            </div>

            {/* Row 5: Bottom Footer */}
            <div className="mt-auto pt-4 border-t border-slate-100 space-y-2">
              <p className="text-xs sm:text-sm text-[#4B5563]">
                <span className="font-medium text-[#111827]">Primary Clinic:</span>{' '}
                <a
                  href={`tel:${CLINIC_PHONE_TEL}`}
                  className="font-medium text-[#111827] hover:text-[#169A62] transition-colors"
                >
                  {CLINIC_PHONE_DISPLAY}
                </a>
              </p>
              <p className="text-xs font-medium text-[#128252]">
                Walk-in &amp; Scheduled Appointments &bull; Joint Pain, Fractures &amp; Ortho Consultation
              </p>
            </div>
          </div>
        </div>

        {/* 4. Compact Direct Contact Bar */}
        <div className="mt-6 rounded-2xl bg-emerald-50/70 border border-emerald-100 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-[#111827] text-center sm:text-left">
            Need to book an appointment or ask a query directly?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href={`tel:${CLINIC_PHONE_TEL}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#128252] hover:text-[#169A62] transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{CLINIC_PHONE_DISPLAY}</span>
            </a>
            <a
              href={`mailto:${CLINIC_EMAIL}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#128252] hover:text-[#169A62] transition-colors break-all"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{CLINIC_EMAIL}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
