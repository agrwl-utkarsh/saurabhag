import { useState } from 'react';
import { CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import {
  WEB3FORMS_ACCESS_KEY,
  CLINIC_WHATSAPP_NUMBER,
  GOOGLE_MAPS_EMBED_SRC,
} from '../config/clinic';

const ACCESS_KEY = WEB3FORMS_ACCESS_KEY;

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  clinicSlot: 'Monday – Saturday (6:00 PM – 9:00 PM)',
  notes: '',
};

export default function MapAndBookingSection() {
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
          subject: `New Appointment Request: ${formData.name} (${formData.clinicSlot})`,
          from_name: 'Aastha Bone & Joint Clinic Website',
          name: formData.name.trim(),
          email: formData.email.trim() || 'Not provided',
          phone: formData.phone.trim(),
          clinic_day_time: formData.clinicSlot,
          notes: formData.notes.trim() || 'None provided',
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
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
      `Clinic Day & Time: ${formData.clinicSlot}`,
      formData.email.trim() ? `Email: ${formData.email.trim()}` : null,
      formData.notes.trim() ? `Notes: ${formData.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
  };

  return (
    <section
      id="location"
      className="scroll-mt-20 py-10 sm:py-16 px-4 sm:px-6 lg:px-8"
      aria-labelledby="location-booking-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#169A62] mb-2">
            Location &amp; Appointments
          </p>
          <h2
            id="location-booking-heading"
            className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111827]"
          >
            Visit us in Moradabad
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563]">
            Aastha Bone and Joint Clinic, Kanth Road, near Muskan Nursing Home / Old MDA Office,
            Ashiyana Colony, Moradabad, Uttar Pradesh 244001
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left Half: Google Map */}
          <div className="bg-[#F1F2EE] rounded-2xl p-4 flex flex-col">
            <div className="rounded-xl overflow-hidden bg-white flex-1 min-h-[340px] lg:min-h-full">
              <iframe
                title="Aastha Bone and Joint Clinic Moradabad Map"
                src={GOOGLE_MAPS_EMBED_SRC}
                className="w-full h-full min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Right Half: Appointment Booking Form */}
          <div id="reservation" className="scroll-mt-20 flex flex-col">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col flex-1">
              <div className="bg-[#F1F2EE] rounded-2xl p-6 sm:p-7 flex-1">
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111827] mb-5">
                  Schedule Consultation
                </h3>

                {status === 'success' ? (
                  <div className="bg-white rounded-xl p-8 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-[#169A62] mx-auto" aria-hidden="true" />
                    <h4 className="text-lg font-semibold text-[#111827]">
                      Appointment Request Sent
                    </h4>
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
                        <label htmlFor="clinic-slot" className="block text-xs font-medium text-[#4B5563] mb-1.5">
                          Clinic Day &amp; Time
                        </label>
                        <select
                          id="clinic-slot"
                          name="clinicSlot"
                          value={formData.clinicSlot}
                          onChange={handleChange}
                          className="w-full rounded-lg bg-white px-4 py-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#169A62]/30"
                        >
                          <option value="Monday – Saturday (6:00 PM – 9:00 PM)">
                            Monday – Saturday · 6:00 PM – 9:00 PM
                          </option>
                          <option value="Sunday (12:00 PM – 2:00 PM)">
                            Sunday · 12:00 PM – 2:00 PM
                          </option>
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

              {status !== 'success' && (
                <div className="mt-4 space-y-3">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full rounded-full bg-[#169A62] hover:bg-[#128252] disabled:opacity-60 text-white text-sm sm:text-base font-medium py-3.5 px-6 transition-colors cursor-pointer"
                  >
                    {status === 'submitting' ? 'Sending Request...' : 'Book Appointment'}
                  </button>

                  <div>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#169A62]/10 hover:bg-[#169A62]/20 border border-[#169A62]/25 text-[#128252] text-sm sm:text-base font-medium py-3 px-6 transition-colors"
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
      </div>
    </section>
  );
}
