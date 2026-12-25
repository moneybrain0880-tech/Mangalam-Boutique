import { Check, ChevronLeft, ChevronRight, Eye, Maximize2 } from 'lucide-react';
import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { getShortSizeDisplay } from '../data/products';
import type { Translations } from '../data/translations';
import type { Language, Product } from '../types/store';
import { buildSingleOrderMessage, buildWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  product: Product;
  lang: Language;
  t: Translations;
  onAddToBag: (product: Product, sizeCode: string, quantity: number) => void;
  onQuickView: (product: Product, initialSizeCode: string, initialImageIndex?: number) => void;
  priority?: boolean;
}

export function ProductCard({
  product,
  lang,
  t,
  onAddToBag,
  onQuickView,
  priority = false,
}: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.defaultSizeCode);
  const [justAdded, setJustAdded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const timerRef = useRef<number | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const gallery = product.images && product.images.length > 0 ? product.images : [product.imageUrl];
  const hasCarousel = gallery.length > 1;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const goToSlide = (targetIndex: number, e?: MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const normalized = (targetIndex + gallery.length) % gallery.length;
    setActiveSlide(normalized);
    const el = carouselRef.current;
    if (el) {
      el.scrollTo({
        left: normalized * el.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    const clamped = Math.max(0, Math.min(gallery.length - 1, idx));
    if (clamped !== activeSlide) {
      setActiveSlide(clamped);
    }
  };

  const handleAdd = () => {
    onAddToBag(product, selectedSize, 1);
    setJustAdded(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setJustAdded(false), 1400);
  };

  const singleWaMessage = buildSingleOrderMessage(product, selectedSize, 1, lang);
  const singleWaUrl = buildWhatsAppUrl(singleWaMessage);

  const discountPct =
    product.mrp && product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : null;

  return (
    <article className="group flex flex-col h-full bg-white rounded-xl border border-[#E6D5B8] overflow-hidden transition-all duration-200 hover:border-[#C5A059] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-14px_rgba(109,26,26,0.22)]">
      {/* 3:4 High-Res Portrait Image / Swipeable Carousel */}
      <div
        className={`relative aspect-[3/4] w-full overflow-hidden ${
          product.imageFit === 'contain'
            ? 'bg-gradient-to-b from-[#F8F4EC] to-[#EFE8DA]'
            : 'bg-[#F3ECE0]'
        }`}
      >
        {hasCarousel ? (
          <>
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar touch-pan-x"
              aria-label={product.title[lang]}
            >
              {gallery.map((imgSrc, idx) => (
                <button
                  key={imgSrc}
                  type="button"
                  onClick={() => onQuickView(product, selectedSize, idx)}
                  aria-label={`${t.fullScreen.viewAria}: ${product.title[lang]} (${idx + 1}/${gallery.length})`}
                  className="w-full h-full shrink-0 snap-center snap-always cursor-pointer text-left focus-visible:outline-offset-[-3px]"
                >
                  <SafeImage
                    src={imgSrc}
                    alt={`${product.title[lang]} - ${idx + 1}`}
                    fallbackTitle={product.title[lang]}
                    loading={priority && idx === 0 ? 'eager' : 'lazy'}
                    className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                      product.imageFit === 'contain'
                        ? 'object-contain object-center p-1'
                        : idx === 0
                          ? 'object-cover object-top'
                          : 'object-cover object-center'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Subtle Top-Right Full-Screen Expand Hint */}
            <button
              type="button"
              onClick={() => onQuickView(product, selectedSize, activeSlide)}
              aria-label={`${t.fullScreen.viewAria}: ${product.title[lang]}`}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/88 backdrop-blur-xs border border-[#E6D5B8] text-[#241614] inline-flex items-center justify-center shadow-xs opacity-90 hover:opacity-100 hover:bg-[#6D1A1A] hover:text-white hover:border-[#6D1A1A] transition-colors duration-150 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>

            {/* Previous / Next Carousel Arrows */}
            <button
              type="button"
              onClick={(e) => goToSlide(activeSlide - 1, e)}
              aria-label={t.fullScreen.prevAria}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/88 backdrop-blur-xs border border-[#E6D5B8] text-[#241614] hover:bg-[#6D1A1A] hover:text-[#FAF7F2] hover:border-[#6D1A1A] inline-flex items-center justify-center shadow-xs transition-all duration-150 cursor-pointer opacity-90 sm:opacity-80 sm:group-hover:opacity-100"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => goToSlide(activeSlide + 1, e)}
              aria-label={t.fullScreen.nextAria}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/88 backdrop-blur-xs border border-[#E6D5B8] text-[#241614] hover:bg-[#6D1A1A] hover:text-[#FAF7F2] hover:border-[#6D1A1A] inline-flex items-center justify-center shadow-xs transition-all duration-150 cursor-pointer opacity-90 sm:opacity-80 sm:group-hover:opacity-100"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Pagination Dots */}
            <div
              className="absolute bottom-3.5 left-3 z-10 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/40 backdrop-blur-xs"
              role="tablist"
              aria-label={lang === 'hi' ? 'उत्पाद की तस्वीरें' : 'Product photos'}
            >
              {gallery.map((_, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${idx + 1} / ${gallery.length}`}
                    onClick={(e) => goToSlide(idx, e)}
                    className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      isActive ? 'w-4 bg-[#DFC58E]' : 'w-1.5 bg-white/65 hover:bg-white'
                    }`}
                  />
                );
              })}
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={() => onQuickView(product, selectedSize, 0)}
            aria-label={`${t.fullScreen.viewAria}: ${product.title[lang]}`}
            className="block w-full h-full cursor-pointer text-left focus-visible:outline-offset-[-3px]"
          >
            <SafeImage
              src={product.imageUrl}
              alt={product.title[lang]}
              fallbackTitle={product.title[lang]}
              loading={priority ? 'eager' : 'lazy'}
              className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                product.imageFit === 'contain'
                  ? 'object-contain object-center p-1'
                  : 'object-cover object-top'
              }`}
            />
            <span
              aria-hidden="true"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/88 backdrop-blur-xs border border-[#E6D5B8] text-[#241614] inline-flex items-center justify-center shadow-xs opacity-90 group-hover:opacity-100 group-hover:bg-[#6D1A1A] group-hover:text-white group-hover:border-[#6D1A1A] transition-colors duration-150"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </button>
        )}

        {/* Single Offer Badge (only where explicitly specified) */}
        {product.badge && (
          <span
            className={`pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 rounded-sm text-[11px] font-semibold tracking-wide shadow-xs ${
              product.badgeTone === 'gold'
                ? 'bg-[#C5A059] text-[#241614]'
                : 'bg-[#6D1A1A] text-[#FAF7F2]'
            }`}
          >
            {product.badge[lang]}
          </span>
        )}

        {/* Quick View Trigger */}
        <button
          type="button"
          onClick={() => onQuickView(product, selectedSize, activeSlide)}
          className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/92 backdrop-blur-xs border border-[#E6D5B8] text-[#241614] text-xs font-medium shadow-xs hover:bg-[#6D1A1A] hover:text-[#FAF7F2] hover:border-[#6D1A1A] transition-colors duration-150 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{t.quickView}</span>
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        {/* Clean unboxed category kicker */}
        <div className="flex items-center justify-between gap-2 text-[11.5px] font-medium text-[#8C6A2E]">
          <span>{product.categoryLabel?.[lang] ?? t.categoryTags[product.category]}</span>
          {discountPct && (
            <span className="text-[#6D1A1A] font-semibold tabular-nums">
              {t.offPercent(discountPct)}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="mt-1.5">
          <button
            type="button"
            onClick={() => onQuickView(product, selectedSize, activeSlide)}
            className="text-left text-[16.5px] sm:text-[17.5px] font-bold text-[#241614] leading-[1.35] hover:text-[#6D1A1A] transition-colors line-clamp-2 cursor-pointer"
            style={{
              fontFamily: lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
            }}
          >
            {product.title[lang]}
          </button>
        </h3>

        {/* Short 2-line boutique description */}
        <p className="mt-1.5 text-[13px] sm:text-[13.5px] text-[#66514C] leading-[1.55] line-clamp-2">
          {product.description[lang]}
        </p>

        {/* Price Row */}
        <div className="mt-3.5 flex items-baseline gap-2.5 flex-wrap">
          <span className="text-[20px] sm:text-[21px] font-bold text-[#6D1A1A] tabular-nums tracking-tight">
            {formatINR(product.price)}
          </span>
          {product.mrp && product.mrp > product.price && (
            <>
              <span className="text-sm text-[#8F7B75] line-through tabular-nums">
                {formatINR(product.mrp)}
              </span>
              <span className="text-xs font-medium text-[#167A41] tabular-nums">
                {t.saveAmount(formatINR(product.mrp - product.price))}
              </span>
            </>
          )}
        </div>

        {/* Size / Stitching Selector */}
        <div className="mt-3.5 pt-3 border-t border-[#E6D5B8]/65">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[12px] font-medium text-[#5A4540]">
              {product.sizes.length === 6
                ? t.sizeOrStitchingLabel
                : product.isUnstitchedSet
                  ? t.stitchingLabel
                  : product.isFreeSizeSaree
                    ? t.freeSizeBlouseLabel
                    : t.sizeLabel}
            </span>
            {product.isFreeSizeSaree && (
              <span className="text-[11px] text-[#8C6A2E]">
                {lang === 'hi' ? 'साड़ी: फ्री साइज' : 'Saree: Free Size'}
              </span>
            )}
            {product.isUnstitchedSet && (
              <span className="text-[11px] text-[#8C6A2E]">{t.stitchingHelper}</span>
            )}
          </div>
          {product.sizes.length === 6 ? (
            <div
              className="space-y-1.5"
              role="radiogroup"
              aria-label={t.sizeOrStitchingLabel}
            >
              <div className="grid grid-cols-2 gap-1.5">
                {product.sizes.slice(0, 2).map((size) => {
                  const active = selectedSize === size.code;
                  return (
                    <button
                      key={size.code}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedSize(size.code)}
                      className={`h-8 px-2 rounded-md text-xs font-semibold border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#6D1A1A] text-[#FAF7F2] border-[#6D1A1A] shadow-2xs'
                          : 'bg-[#FAF7F2] text-[#241614] border-[#E6D5B8] hover:border-[#C5A059] hover:bg-[#F3ECE0]'
                      }`}
                    >
                      {getShortSizeDisplay(size, lang)}
                    </button>
                  );
                })}
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {product.sizes.slice(2).map((size) => {
                  const active = selectedSize === size.code;
                  return (
                    <button
                      key={size.code}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedSize(size.code)}
                      className={`h-8 px-2 rounded-md text-xs font-semibold border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#6D1A1A] text-[#FAF7F2] border-[#6D1A1A] shadow-2xs'
                          : 'bg-[#FAF7F2] text-[#241614] border-[#E6D5B8] hover:border-[#C5A059] hover:bg-[#F3ECE0]'
                      }`}
                    >
                      {getShortSizeDisplay(size, lang)}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              className={`grid gap-1.5 ${
                product.sizes.length === 1
                  ? 'grid-cols-1'
                  : product.sizes.length === 2
                    ? 'grid-cols-2'
                    : 'grid-cols-4'
              }`}
              role="radiogroup"
              aria-label={product.isUnstitchedSet ? t.stitchingLabel : t.sizeLabel}
            >
              {product.sizes.map((size) => {
                const active = selectedSize === size.code;
                return (
                  <button
                    key={size.code}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedSize(size.code)}
                    className={`h-9 px-2 rounded-md text-xs font-semibold border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#6D1A1A] text-[#FAF7F2] border-[#6D1A1A] shadow-2xs'
                        : 'bg-[#FAF7F2] text-[#241614] border-[#E6D5B8] hover:border-[#C5A059] hover:bg-[#F3ECE0]'
                    }`}
                  >
                    {getShortSizeDisplay(size, lang)}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Primary Purchase Actions */}
        <div className="mt-auto pt-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className={`w-full min-h-[42px] px-4 py-2.5 rounded-lg text-[13px] font-semibold border transition-colors duration-150 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
              justAdded
                ? 'bg-[#6D1A1A] text-[#FAF7F2] border-[#6D1A1A]'
                : 'bg-white text-[#6D1A1A] border-[#6D1A1A] hover:bg-[#6D1A1A] hover:text-[#FAF7F2]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>{t.addedToBag}</span>
              </>
            ) : (
              <span>{t.addToBag}</span>
            )}
          </button>

          <a
            href={singleWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[42px] px-4 py-2.5 rounded-lg bg-[#167A41] hover:bg-[#116234] text-white text-[13px] font-semibold transition-colors duration-150 inline-flex items-center justify-center gap-2 shadow-2xs whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{t.whatsappOrderShort}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
