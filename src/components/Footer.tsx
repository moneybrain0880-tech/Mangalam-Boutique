import { Clock, MapPin } from 'lucide-react';
import { BRAND_CONFIG } from '../data/products';
import type { Translations } from '../data/translations';
import type { Language } from '../types/store';
import { buildGeneralInquiryUrl } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  lang: Language;
  t: Translations;
  hasMobileBar: boolean;
}

export function Footer({ lang, t, hasMobileBar }: FooterProps) {
  return (
    <footer
      className={`bg-[#3E0D0D] text-[#F2E6D0] border-t-2 border-[#C5A059]/70 ${
        hasMobileBar ? 'pb-20 sm:pb-0' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-[#C5A059] bg-[#6D1A1A] shrink-0">
                <SafeImage
                  src={BRAND_CONFIG.logoUrl}
                  alt={BRAND_CONFIG.name[lang]}
                  variant="logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2
                  className="text-xl font-bold text-[#FAF7F2] leading-tight"
                  style={{
                    fontFamily: lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
                  }}
                >
                  {BRAND_CONFIG.name[lang]}
                </h2>
                <p className="text-xs text-[#DFC58E] mt-0.5">
                  {lang === 'hi' ? 'Mangalam Boutique' : 'मंगलम् बुटीक'}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#E5D6BC] leading-relaxed max-w-sm">
              {t.heroSubtext}
            </p>
            <p className="mt-2.5 text-xs text-[#C5A059]">{t.footer.shippingNote}</p>
          </div>

          {/* Store Address Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#DFC58E] mb-3">
              {t.footer.visitLabel}
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#FAF7F2] leading-relaxed">
              <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
              <div>
                <p>{BRAND_CONFIG.addressExactEn}</p>
                {lang === 'hi' && (
                  <p className="text-xs text-[#E5D6BC]/85 mt-1">{BRAND_CONFIG.address.hi}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#E5D6BC] mt-3">
              <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span>{BRAND_CONFIG.hours[lang]}</span>
            </div>
          </div>

          {/* Direct WhatsApp Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#DFC58E] mb-3">
              {t.footer.orderLineLabel}
            </h3>
            <a
              href={buildGeneralInquiryUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-5 py-3 rounded-lg bg-[#167A41] hover:bg-[#116234] text-white text-sm font-semibold transition-colors duration-150 shadow-sm whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">{BRAND_CONFIG.displayPhone}</span>
            </a>
            <p className="mt-2.5 text-xs text-[#E5D6BC]/85">{t.footer.whatsappBtn}</p>
          </div>
        </div>

        {/* Bottom Copyright & Subtle VerveLaunch Credit */}
        <div className="mt-10 pt-6 border-t border-[#C5A059]/25 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#DFC58E]/80">
          <p>{t.footer.rights}</p>
          <p className="tracking-wide text-[#DFC58E]/70">{BRAND_CONFIG.credit}</p>
        </div>
      </div>
    </footer>
  );
}
