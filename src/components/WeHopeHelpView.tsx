import { MapPin, PhoneCall } from 'lucide-react';
import { WEHOPE_LOCATIONS, WEHOPE_PROGRAMS } from '../data/housingData';
import { OFFICIAL_URLS } from '../utils/linkifyText';
import { EditorialImage } from './EditorialImage';
import { LinkedText, OfficialExternalLink } from './LinkedText';

export function WeHopeHelpView() {
  return (
    <div className="space-y-10">
      <section className="grid lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E6E2DA] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#57534E]">
              <LinkedText text="WeHOPE · East Palo Alto & San Jose" />
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#18181B]">
              <LinkedText text="WeHOPE Community Programs" />
            </h1>
            <p className="text-base text-[#44403C] leading-relaxed">
              <LinkedText text="Reach out to a local WeHOPE intake site for temporary shelter, safe parking, mobile hygiene, employment training, and housing navigation support." />
            </p>
            <p className="text-xs text-[#57534E]">
              Official website:{' '}
              <OfficialExternalLink href={OFFICIAL_URLS.wehope} domain="wehope.org">
                wehope.org
              </OfficialExternalLink>
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[#E6E2DA]">
            {WEHOPE_LOCATIONS.map((loc) => (
              <div key={loc.label} className="space-y-1.5">
                <h2 className="text-sm font-semibold text-[#18181B]">{loc.label}</h2>
                <p className="text-xs text-[#57534E] flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0F6E66] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{loc.address}</span>
                </p>
                <a
                  href={loc.tel}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F6E66] hover:underline tabular-nums pt-0.5"
                >
                  <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{loc.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        <EditorialImage
          src="/src/assets/images/wehope_resource_center_1797210678461.jpg"
          alt="Bright community resource center desk with organized housing support folders"
          caption="Case managers meet side-by-side with guests to prepare documents and unlock eligible housing lists."
          className="lg:col-span-5"
        />
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#18181B]">
          Regional Services & Support Lanes
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {WEHOPE_PROGRAMS.map((prog) => (
            <article
              key={prog.name}
              className="bg-white border border-[#E6E2DA] rounded-2xl p-6 space-y-2.5"
            >
              <h3 className="text-lg font-semibold text-[#0F6E66]">{prog.name}</h3>
              <p className="text-xs font-medium text-[#57534E]">{prog.locations}</p>
              <p className="text-sm text-[#292524] leading-relaxed pt-1">{prog.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
