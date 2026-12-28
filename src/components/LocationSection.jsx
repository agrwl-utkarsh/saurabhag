import { ExternalLink, MapPin } from 'lucide-react';
import { GOOGLE_MAPS_EMBED_SRC, GOOGLE_MAPS_LINK } from '../config/clinic';

export default function LocationSection() {
  return (
    <section
      id="location"
      className="scroll-mt-20 py-10 sm:py-16 px-4 sm:px-6 lg:px-8"
      aria-labelledby="location-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#169A62] mb-2">
            Clinic Location
          </p>
          <h2
            id="location-heading"
            className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111827]"
          >
            Visit us in Moradabad
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563]">
            Aastha Bone and Joint Clinic, Kanth Road, near Muskan Nursing Home / Old MDA Office,
            Ashiyana Colony, Moradabad, Uttar Pradesh 244001
          </p>
        </div>

        <div className="bg-[#F1F2EE] rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="rounded-2xl overflow-hidden bg-white">
            <iframe
              title="Aastha Bone and Joint Clinic Moradabad Map"
              src={GOOGLE_MAPS_EMBED_SRC}
              className="w-full h-[320px] sm:h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 py-1">
            <div className="flex items-center gap-2.5 text-sm text-[#4B5563]">
              <MapPin className="w-4 h-4 text-[#169A62] shrink-0" aria-hidden="true" />
              <span>
                Kanth Road, near Muskan Nursing Home / Old MDA Office, Ashiyana Colony, Moradabad, UP 244001
              </span>
            </div>

            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#169A62] hover:bg-[#128252] text-white text-sm font-medium px-6 py-3 transition-colors whitespace-nowrap"
            >
              Open in Google Maps
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
