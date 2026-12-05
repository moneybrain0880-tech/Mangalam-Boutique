import { ShoppingBag } from 'lucide-react';
import { BRAND_CONFIG } from '../data/products';
import type { Translations } from '../data/translations';
import type { Language } from '../types/store';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  t: Translations;
}

export function Header({ lang, onChangeLang, cartCount, onOpenCart, t }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E6D5B8]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-6">
        {/* Brand Identity: Logo + Name + Location Subtitle */}
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink group focus-visible:rounded-lg"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-[#C5A059] bg-[#6D1A1A] shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-[1.03]">
            <SafeImage
              src={BRAND_CONFIG.logoUrl}
              alt={BRAND_CONFIG.name[lang]}
              variant="logo"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <span
              className="block text-[16px] sm:text-[21px] font-bold text-[#6D1A1A] tracking-tight truncate"
              style={{
                fontFamily: lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
              }}
            >
              {BRAND_CONFIG.name[lang]}
            </span>
            <span className="block text-[10.5px] sm:text-[12px] text-[#7A615B] truncate mt-0.5">
              {BRAND_CONFIG.locationSubtitle[lang]}
            </span>
          </div>
        </a>

        {/* Controls: Prominent Bilingual Pill Toggle + Shopping Bag */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center rounded-full border border-[#C5A059] bg-white p-0.5 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => onChangeLang('hi')}
              aria-pressed={lang === 'hi'}
              className={`px-2.5 sm:px-3.5 py-1.5 text-[11.5px] sm:text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'hi'
                  ? 'bg-[#6D1A1A] text-[#FAF7F2] shadow-2xs'
                  : 'text-[#6D1A1A] hover:bg-[#FAF7F2]'
              }`}
            >
              हिन्दी
            </button>
            <span className="text-[#C5A059]/60 text-[10px] select-none px-0.5" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 sm:px-3.5 py-1.5 text-[11.5px] sm:text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#6D1A1A] text-[#FAF7F2] shadow-2xs'
                  : 'text-[#6D1A1A] hover:bg-[#FAF7F2]'
              }`}
            >
              English
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${t.bagAria} (${cartCount})`}
            className="relative inline-flex items-center justify-center gap-2 h-10 sm:h-11 px-3 sm:px-4 rounded-full border border-[#E6D5B8] bg-white text-[#6D1A1A] hover:border-[#C5A059] hover:bg-[#F3ECE0]/60 transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px] sm:w-5 sm:h-5 stroke-[1.9]" />
            <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
              {t.bagLabel}
            </span>
            <span
              className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold tabular-nums transition-transform duration-150 ${
                cartCount > 0
                  ? 'bg-[#6D1A1A] text-[#FAF7F2] scale-100'
                  : 'bg-[#F3ECE0] text-[#6D1A1A]'
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
