import { MapPin, PhoneCall } from 'lucide-react';
import { WEHOPE_LOCATIONS, WEHOPE_PROGRAMS } from '../data/housingData';
import { useLanguage } from '../i18n/LanguageContext';
import { OFFICIAL_URLS } from '../utils/linkifyText';
import { EditorialImage } from './EditorialImage';
import { LinkedText, OfficialExternalLink } from './LinkedText';

export function WeHopeHelpView() {
  const { t } = useLanguage();
  const { materials } = t;

  return (
    <div className="space-y-8 sm:space-y-10">
      <section className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">
              <LinkedText text={materials.wehopeEyebrow} />
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              <LinkedText text={materials.wehopeTitle} />
            </h2>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              <LinkedText text={materials.wehopeIntro} />
            </p>
            <p className="text-xs text-[#475569]">
              {materials.wehopeWebsiteLabel}{' '}
              <OfficialExternalLink href={OFFICIAL_URLS.wehope} domain="wehope.org">
                wehope.org
              </OfficialExternalLink>
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E8F0]">
            {WEHOPE_LOCATIONS.map((loc) => (
              <div key={loc.label} className="space-y-1">
                <h3 className="text-sm font-semibold text-[#0F172A]">{loc.label}</h3>
                <p className="text-xs text-[#475569] flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{loc.address}</span>
                </p>
                <a
                  href={loc.tel}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0F766E] hover:underline tabular-nums"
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
          alt={materials.wehopeImgAlt}
          caption={materials.wehopeImgCaption}
          className="lg:col-span-5"
        />
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
          {materials.wehopeServicesTitle}
        </h2>
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          {WEHOPE_PROGRAMS.map((prog) => (
            <article
              key={prog.name}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-6 space-y-2.5"
            >
              <h3 className="text-lg font-semibold text-[#0F766E]">{prog.name}</h3>
              <p className="text-xs font-medium text-[#475569]">{prog.locations}</p>
              <p className="text-sm text-[#334155] leading-relaxed pt-1">{prog.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
