import { useState } from 'react';
import { CheckCircle2, MessageCircle, Stethoscope, AlertCircle } from 'lucide-react';
import {
  WEB3FORMS_ACCESS_KEY,
  CLINIC_WHATSAPP_NUMBER,
  DOCTOR_PHOTO_SRC,
  DOCTOR_PHOTO_ALT,
} from '../config/clinic';

// Replace WEB3FORMS_ACCESS_KEY in src/config/clinic.js (or directly here) with your Web3Forms key.
const ACCESS_KEY = WEB3FORMS_ACCESS_KEY; // 'YOUR_ACCESS_KEY_HERE'

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  preferredTime: 'Morning',
  notes: '',
};

export default function BookingSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = formData.phone.replace(/[^\d+]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New Appointment Request: ${formData.name} (${formData.preferredTime})`,
          from_name: 'Aastha Bone & Joint Clinic Website',
          name: formData.name.trim(),
          email: formData.email.trim() || 'Not provided',
          phone: formData.phone.trim(),
          preferred_time: formData.preferredTime,
          notes: formData.notes.trim() || 'None provided',
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFeedbackMessage(
          'Your appointment request has been received. Our clinic team will call you shortly to confirm your slot.'
        );
        setFormData(INITIAL_FORM);
      } else {
        setStatus('error');
        setFeedbackMessage(
          result.message || 'Unable to submit right now. Please use WhatsApp or call the clinic.'
        );
      }
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Network error while sending your request. You can also send your details directly via WhatsApp.'
      );
    }
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      'Hello Dr. Saurabh Agarwal Clinic,',
      'I would like to book an appointment:',
      `Name: ${formData.name.trim() || 'Not specified'}`,
      `Phone: ${formData.phone.trim() || 'Not specified'}`,
      `Preferred Time: ${formData.preferredTime}`,
      formData.email.trim() ? `Email: ${formData.email.trim()}` : null,
      formData.notes.trim() ? `Notes: ${formData.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
  };

  return (
    <section
      id="reservation"
      className="scroll-mt-20 py-8 sm:py-12 px-4 sm:px-6 lg:px-8"
      aria-labelledby="booking-heading"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Column: Doctor Consultation Photo */}
        <div className="lg:col-span-5">
          <div className="h-full min-h-[360px] sm:min-h-[460px] rounded-2xl overflow-hidden bg-[#F1F2EE]">
            {/* Replace DOCTOR_PHOTO_SRC in src/config/clinic.js with Dr. Agarwal's real photo */}
            <img
              src={DOCTOR_PHOTO_SRC}
              alt={DOCTOR_PHOTO_ALT}
              className="w-full h-full object-cover object-top"
              loading="eager"
            />
          </div>
        </div>

        {/* Right Column: Soft Stone Booking Card + Primary Pill CTA */}
        <div className="lg:col-span-7 flex flex-col">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col flex-1">
            <div className="bg-[#F1F2EE] rounded-2xl p-6 sm:p-8 flex-1">
              {/* Doctor Avatar Badge */}
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-full bg-[#169A62] text-white inline-flex items-center justify-center">
                  <Stethoscope className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-[#111827]">
                  Dr. Saurabh Agarwal · MBBS, MS (Orthopedics)
                </span>
              </div>

              <h2
                id="booking-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111827] mb-6"
              >
                Schedule a consultation for expert diagnosis
              </h2>

              {status === 'success' ? (
                <div className="bg-white rounded-xl p-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#169A62] mx-auto" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-[#111827]">
                    Appointment Request Sent
                  </h3>
                  <p className="text-sm text-[#4B5563] max-w-md mx-auto leading-relaxed">
                    {feedbackMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="inline-flex items-center justify-center rounded-full bg-[#F1F2EE] hover:bg-[#E7E8E3] text-[#111827] text-sm font-medium px-5 py-2.5 transition-colors mt-2"
                  >
                    Book Another Appointment
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="patient-name" className="block text-xs font-medium text-[#4B5563] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="patient-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g., Rajesh Kumar"
                        className="w-full rounded-lg bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#169A62]/30"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="patient-email" className="block text-xs font-medium text-[#4B5563] mb-1.5">
                        Email Address (optional)
                      </label>
                      <input
                        id="patient-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@example.com"
                        className="w-full rounded-lg bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#169A62]/30"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="patient-phone" className="block text-xs font-medium text-[#4B5563] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="patient-phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-lg bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#169A62]/30"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="preferred-time" className="block text-xs font-medium text-[#4B5563] mb-1.5">
                        Preferred Time
                      </label>
                      <select
                        id="preferred-time"
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className="w-full rounded-lg bg-white px-4 py-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#169A62]/30"
                      >
                        <option value="Morning">Morning</option>
                        <option value="Evening">Evening</option>
                        <option value="Any">Any</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="patient-notes" className="block text-xs font-medium text-[#4B5563] mb-1.5">
                      Consultation Notes
                    </label>
                    <textarea
                      id="patient-notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Anything you'd like me to know beforehand? (e.g., knee pain for 3 months, fracture follow-up)"
                      className="w-full rounded-lg bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#169A62]/30 resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-start gap-2 rounded-lg bg-white px-4 py-3 text-xs text-red-700">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feedbackMessage}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Directly below the card: Full-width pill CTA + WhatsApp link */}
            {status !== 'success' && (
              <div className="mt-4 space-y-3">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full rounded-full bg-[#169A62] hover:bg-[#128252] disabled:opacity-60 text-white text-sm sm:text-base font-medium py-3.5 px-6 transition-colors cursor-pointer"
                >
                  {status === 'submitting' ? 'Sending Request...' : 'Book Appointment'}
                </button>

                <div className="text-center">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#4B5563] hover:text-[#169A62] transition-colors py-1"
                  >
                    <MessageCircle className="w-4 h-4 text-[#169A62]" aria-hidden="true" />
                    Send via WhatsApp
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
