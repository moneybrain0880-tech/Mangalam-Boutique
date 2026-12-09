import { ArrowDown } from 'lucide-react';
import { getProductById, PRODUCTS } from '../data/products';
import type { Translations } from '../data/translations';
import type { Language, Product } from '../types/store';
import { buildGeneralInquiryUrl, formatINR } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroProps {
  lang: Language;
  t: Translations;
  onQuickView: (product: Product) => void;
}

export function Hero({ lang, t, onQuickView }: HeroProps) {
  // Featured desktop lookbook previews looked up by stable product ID
  const spotlightBridal = getProductById('ivory-gold-bridal-lehenga') ?? PRODUCTS[0];
  const spotlightSaree = getProductById('hot-pink-silk-saree') ?? PRODUCTS[1];

  return (
    <section
      id="top"
      className="relative bg-zari-pattern text-[#FAF7F2] border-b border-[#C5A059]/45 overflow-hidden"
    >
      {/* Subtle antique gold inner hairline border on larger screens */}
      <div
        className="pointer-events-none absolute inset-x-3 inset-y-2.5 sm:inset-x-6 sm:inset-y-3.5 border border-[#C5A059]/25 rounded-sm"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-11 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Primary Editorial Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 text-[11.5px] sm:text-xs font-medium tracking-wider text-[#DFC58E] mb-3 sm:mb-4">
              <span className="h-px w-5 bg-[#C5A059]/80" aria-hidden="true" />
              <span>{t.heroEyebrow}</span>
              <span className="h-px w-5 bg-[#C5A059]/80 lg:hidden" aria-hidden="true" />
            </div>

            <h1
              className="text-[26px] leading-[1.28] sm:text-[36px] sm:leading-[1.22] lg:text-[42px] lg:leading-[1.18] font-bold text-[#FAF7F2] text-balance tracking-[-0.01em] max-w-2xl mx-auto lg:mx-0"
              style={{
                fontFamily: lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
              }}
            >
              {t.heroHeadline}
            </h1>

            <p className="mt-3 sm:mt-4 text-[14px] sm:text-[16px] leading-relaxed text-[#F2E6D0] max-w-xl mx-auto lg:mx-0">
              {t.heroSubtext}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#catalogue"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#C5A059] hover:bg-[#D4B16B] text-[#241614] text-sm font-bold tracking-wide transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0"
              >
                <span>{t.heroCtaPrimary}</span>
                <ArrowDown className="w-4 h-4 stroke-[2.2]" />
              </a>

              <a
                href={buildGeneralInquiryUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#DFC58E]/60 bg-[#521212]/60 hover:bg-[#521212] text-[#FAF7F2] text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#DFC58E]" />
                <span>{t.heroCtaSecondary}</span>
              </a>
            </div>
          </div>

          {/* Desktop Lookbook Twin Arch Showcase (clickable into Quick View) */}
          <div className="hidden lg:grid lg:col-span-5 grid-cols-2 gap-4 items-end">
            <button
              type="button"
              onClick={() => onQuickView(spotlightBridal)}
              className="group relative text-left rounded-t-full rounded-b-lg overflow-hidden border border-[#C5A059]/60 bg-[#521212] p-1.5 transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
            >
              <div className="relative aspect-[3/4] rounded-t-full rounded-b-md overflow-hidden bg-[#3E0D0D]">
                <SafeImage
                  src={spotlightBridal.imageUrl}
                  alt={spotlightBridal.title[lang]}
                  fallbackTitle={spotlightBridal.title[lang]}
                  loading="eager"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3 pt-10">
                  <p className="text-[11px] font-medium text-[#DFC58E] truncate">
                    {spotlightBridal.badge?.[lang]}
                  </p>
                  <p className="text-xs font-semibold text-white tabular-nums">
                    {formatINR(spotlightBridal.price)}
                  </p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onQuickView(spotlightSaree)}
              className="group relative text-left rounded-t-full rounded-b-lg overflow-hidden border border-[#C5A059]/45 bg-[#521212] p-1.5 mb-4 transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
            >
              <div className="relative aspect-[3/4] rounded-t-full rounded-b-md overflow-hidden bg-[#3E0D0D]">
                <SafeImage
                  src={spotlightSaree.imageUrl}
                  alt={spotlightSaree.title[lang]}
                  fallbackTitle={spotlightSaree.title[lang]}
                  loading="eager"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3 pt-10">
                  <p className="text-[11px] font-medium text-[#DFC58E] truncate">
                    {spotlightSaree.badge?.[lang]}
                  </p>
                  <p className="text-xs font-semibold text-white tabular-nums">
                    {formatINR(spotlightSaree.price)}
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
