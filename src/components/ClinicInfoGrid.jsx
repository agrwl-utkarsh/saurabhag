import { Phone, Mail, Clock, MapPin, Check, FileText } from 'lucide-react';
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

const BRING_ITEMS = [
  'Previous X-rays, MRI, or CT scan reports & films',
  'List of current medications & supplements',
  'Previous medical records or discharge summaries',
  'Details of symptoms, injury history & duration',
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
            About &amp; Visit Guide
          </p>
          <h2
            id="clinic-info-heading"
            className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111827]"
          >
            Everything you need for your visit
          </h2>
        </div>

        <div className="bg-[#F1F2EE] rounded-2xl p-4 sm:p-6 space-y-4">
          {/* Top Row: 3 Equal White Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 1. Contact */}
            <div className="bg-white rounded-xl p-6 flex flex-col justify-between">
              <div>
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
            </div>

            {/* 2. Working Hours */}
            <div className="bg-white rounded-xl p-6">
              <div className="w-9 h-9 rounded-full bg-[#F1F2EE] flex items-center justify-center text-[#169A62] mb-4">
                <Clock className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#111827] mb-3">Working Hours</h3>
              <ul className="space-y-2 text-sm text-[#4B5563]">
                {CLINIC_HOURS.map((slot) => (
                  <li key={slot.label} className="flex flex-col">
                    <span className="font-medium text-[#111827]">{slot.label}</span>
                    <span>{slot.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Location */}
            <div className="bg-white rounded-xl p-6">
              <div className="w-9 h-9 rounded-full bg-[#F1F2EE] flex items-center justify-center text-[#169A62] mb-4">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#111827] mb-3">Location</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                <span className="font-medium text-[#111827]">Aastha Bone and Joint Clinic</span>
                , Moradabad &amp;{' '}
                <span className="font-medium text-[#111827]">Asian Vivekanand Hospital</span>,
                Kanth Road, Moradabad - 244001 (Opposite Government Polytechnic)
              </p>
            </div>
          </div>

          {/* Bottom Row: 2 Equal White Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. About & What to Expect */}
            <div className="bg-white rounded-xl p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-[#111827] mb-2.5">
                About &amp; What to Expect
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed mb-5">
                Dr. Saurabh Agarwal (also spelled Dr. Saurabh Agrawal), MBBS, MS (Orthopedics), is
                an Orthopedic Surgeon in Moradabad dedicated to evidence-based bone, joint, and
                trauma care—helping patients regain painless mobility with clarity and compassion.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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

            {/* 2. What to Bring */}
            <div className="bg-white rounded-xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-3">
                <FileText className="w-5 h-5 text-[#169A62]" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-[#111827]">What to Bring</h3>
              </div>
              <p className="text-sm text-[#4B5563] leading-relaxed mb-4">
                Having your recent reports on hand allows Dr. Agarwal to give you a precise
                diagnosis during your very first visit.
              </p>
              <ul className="space-y-2.5">
                {BRING_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#169A62] mt-2 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
