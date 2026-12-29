import { Phone, Mail, Clock, MapPin, Check, Building2 } from 'lucide-react';
import {
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_TEL,
  CLINIC_EMAIL,
  CLINIC_HOURS,
} from '../config/clinic';

const EXPECTATIONS = [
  'Comprehensive Evaluation',
  'Orthopedic Examination',
  'Accurate Diagnosis & Guidance',
  'Personalized Treatment Plan',
];

export default function ClinicInfoGrid() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-10 sm:py-16 px-4 sm:px-6 lg:px-8"
      aria-labelledby="clinic-info-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#169A62] mb-2">
            About &amp; Consultation Timings
          </p>
          <h2
            id="clinic-info-heading"
            className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111827]"
          >
            Where &amp; when to consult Dr. Saurabh Agarwal
          </h2>
        </div>

        <div className="bg-[#F1F2EE] rounded-2xl p-4 sm:p-6 space-y-4">
          {/* Top Row: Full-Width About & What to Expect Card */}
          <div className="bg-white rounded-xl p-6 sm:p-7">
            <h3 className="text-lg font-semibold text-[#111827] mb-2.5">
              About Dr. Saurabh Agarwal
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-5 max-w-4xl">
              Dr. Saurabh Agarwal completed his MBBS and MS (Orthopedics) from IMS, BHU, holds a
              Johnson &amp; Johnson Fellowship, and brings 25+ years of clinical and surgical
              experience. An Ex-Consultant at Apollo Hospital, he consults in Moradabad at{' '}
              <span className="font-medium text-[#111827]">DMR Hospital</span> (11:00 AM – 3:00 PM)
              and{' '}
              <span className="font-medium text-[#111827]">Aastha Bone and Joint Clinic</span>{' '}
              (evening &amp; Sunday OPD)—helping patients regain painless mobility with clarity and
              compassion.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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

          {/* Middle Row: Dual Consultation Schedule (Side-by-Side on Desktop, Stacked on Mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Location 1: DMR Superspeciality Hospital */}
            <div className="bg-white rounded-xl p-6 border border-[#169A62]/15 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="w-9 h-9 rounded-full bg-[#EDF6F1] flex items-center justify-center text-[#169A62]">
                    <Building2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-medium text-[#128252] bg-[#EDF6F1] rounded-full px-3 py-1">
                      24&times;7 Emergency
                    </span>
                    <span className="text-xs font-medium text-[#128252] bg-[#EDF6F1] rounded-full px-3 py-1">
                      Daytime Hospital OPD
                    </span>
                  </div>
                </div>

                <h3 className="text-base font-semibold text-[#111827] mb-2">
                  DMR Superspeciality Hospital
                </h3>

                <div className="space-y-1.5 text-sm text-[#4B5563] mb-3">
                  <p className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#169A62] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <span className="font-medium text-[#111827]">Dr. Agarwal&apos;s OPD:</span>{' '}
                      <span className="font-medium text-[#169A62]">11:00 AM – 3:00 PM (Mon – Sat)</span>
                    </span>
                  </p>
                  <p className="text-xs text-[#4B5563] pl-6">
                    Hospital Hours: Mon – Sat: 11:00 AM – 11:00 PM (Sunday Closed; Emergency open 24/7)
                  </p>
                </div>

                <p className="text-xs text-[#6B7280] leading-relaxed mb-3">
                  Pili Kothi, Near PMS School, Civil Lines, Moradabad – 244001
                </p>

                <p className="text-xs text-[#4B5563] mb-3">
                  <span className="font-medium text-[#111827]">Emergency &amp; Contact:</span>{' '}
                  <a href="tel:05912411334" className="hover:text-[#169A62] transition-colors font-medium">
                    0591-2411334
                  </a>
                  {' | '}
                  <a href="tel:+917520435375" className="hover:text-[#169A62] transition-colors font-medium">
                    +91 7520435375
                  </a>
                </p>
              </div>

              <p className="text-[11px] font-medium text-[#128252] pt-3 border-t border-gray-100">
                Superspeciality &amp; Trauma Care &bull; Surgery &amp; Inpatient Care &bull; Spine &amp; Back Pain Support
              </p>
            </div>

            {/* Location 2: Aastha Bone and Joint Clinic */}
            <div className="bg-white rounded-xl p-6 border border-[#169A62]/15 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-[#EDF6F1] flex items-center justify-center text-[#169A62]">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium text-[#128252] bg-[#EDF6F1] rounded-full px-3 py-1">
                    Evening &amp; Sunday Clinic
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#111827] mb-2">
                  Aastha Bone and Joint Clinic
                </h3>
                <ul className="space-y-1.5 text-sm text-[#4B5563] mb-2.5">
                  {CLINIC_HOURS.map((slot) => (
                    <li key={slot.label} className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-medium text-[#111827]">{slot.label}</span>
                      <span className="font-medium text-[#169A62]">{slot.time}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#6B7280] leading-relaxed">
                  Kanth Road, near Muskan Nursing Home / Old MDA Office, Ashiyana Colony, Moradabad 244001
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Row: Contact & Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Contact */}
            <div className="bg-white rounded-xl p-6">
              <div className="w-9 h-9 rounded-full bg-[#F1F2EE] flex items-center justify-center text-[#169A62] mb-4">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#111827] mb-3">Contact</h3>
              <div className="space-y-2 text-sm text-[#4B5563]">
                <p>
                  <a
                    href={`tel:${CLINIC_PHONE_TEL}`}
                    className="hover:text-[#169A62] transition-colors font-medium text-[#111827]"
                  >
                    {CLINIC_PHONE_DISPLAY}
                  </a>
                </p>
                <p className="flex items-center gap-2 break-all">
                  <Mail className="w-3.5 h-3.5 text-[#6B7280] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${CLINIC_EMAIL}`}
                    className="hover:text-[#169A62] transition-colors"
                  >
                    {CLINIC_EMAIL}
                  </a>
                </p>
              </div>
            </div>

            {/* Clinic Address */}
            <div className="bg-white rounded-xl p-6">
              <div className="w-9 h-9 rounded-full bg-[#F1F2EE] flex items-center justify-center text-[#169A62] mb-4">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#111827] mb-3">Primary Clinic Address</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                <span className="font-medium text-[#111827]">Aastha Bone and Joint Clinic</span>,
                Kanth Road, near Muskan Nursing Home / Old MDA Office, Ashiyana Colony, Moradabad,
                Uttar Pradesh 244001
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
