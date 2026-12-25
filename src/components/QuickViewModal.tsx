import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  Minus,
  Plus,
  Ruler,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type TouchEvent, useEffect, useRef, useState } from 'react';
import { getShortSizeDisplay, SIZE_GUIDE_ROWS } from '../data/products';
import type { Translations } from '../data/translations';
import type { Language, Product } from '../types/store';
import { buildSingleOrderMessage, buildWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface QuickViewModalProps {
  product: Product | null;
  products: Product[];
  initialSizeCode: string;
  initialImageIndex?: number;
  lang: Language;
  t: Translations;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product, sizeCode: string, quantity: number) => void;
}

export function QuickViewModal({
  product,
  products,
  initialSizeCode,
  initialImageIndex = 0,
  lang,
  t,
  onClose,
  onSelectProduct,
  onAddToBag,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState(initialSizeCode);
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(initialImageIndex);
  const touchStartXRef = useRef<number | null>(null);

  const gallery = product
    ? product.images && product.images.length > 0
      ? product.images
      : [product.imageUrl]
    : [];
  const hasMultipleImages = gallery.length > 1;
  const safeImageIndex = Math.min(Math.max(activeImageIndex, 0), Math.max(gallery.length - 1, 0));
  const currentImageSrc = product ? gallery[safeImageIndex] ?? product.imageUrl : '';

  const currentIndex = product ? products.findIndex((p) => p.id === product.id) : -1;
  const hasMultiple = products.length > 1 && currentIndex !== -1;

  const handlePrev = () => {
    if (!hasMultiple) return;
    const prevIdx = (currentIndex - 1 + products.length) % products.length;
    onSelectProduct(products[prevIdx]);
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    const nextIdx = (currentIndex + 1) % products.length;
    onSelectProduct(products[nextIdx]);
  };

  const handlePrevImage = () => {
    if (!hasMultipleImages) return;
    setZoomed(false);
    setActiveImageIndex((idx) => (idx - 1 + gallery.length) % gallery.length);
  };

  const handleNextImage = () => {
    if (!hasMultipleImages) return;
    setZoomed(false);
    setActiveImageIndex((idx) => (idx + 1) % gallery.length);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (zoomed || !hasMultipleImages) return;
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (zoomed || !hasMultipleImages || touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX === 'number') {
      const deltaX = endX - touchStartXRef.current;
      if (Math.abs(deltaX) > 45) {
        if (deltaX < 0) handleNextImage();
        else handlePrevImage();
      }
    }
    touchStartXRef.current = null;
  };

  useEffect(() => {
    if (product) {
      const maxIdx = Math.max((product.images?.length ?? 1) - 1, 0);
      setSelectedSize(initialSizeCode || product.defaultSizeCode);
      setActiveImageIndex(Math.min(Math.max(initialImageIndex, 0), maxIdx));
      setQuantity(1);
      setShowSizeGuide(false);
      setShowDetails(false);
      setZoomed(false);
      setAddedFeedback(false);
    }
  }, [product, initialSizeCode, initialImageIndex]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showDetails) {
          setShowDetails(false);
        } else if (zoomed) {
          setZoomed(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        const prevIdx = (currentIndex - 1 + products.length) % products.length;
        onSelectProduct(products[prevIdx]);
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        const nextIdx = (currentIndex + 1) % products.length;
        onSelectProduct(products[nextIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, showDetails, zoomed, hasMultiple, currentIndex, products, onSelectProduct, onClose]);

  const handleAdd = () => {
    if (!product) return;
    onAddToBag(product, selectedSize, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => {
      setAddedFeedback(false);
    }, 1400);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="fullscreen-viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
          className="fixed inset-0 z-50 w-screen h-[100dvh] bg-[#120606] text-[#FAF7F2] flex flex-col overflow-hidden"
        >
          {/* Top Full-Screen Header Bar */}
          <div className="relative z-20 px-3 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-b from-black/85 via-black/55 to-transparent flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0 flex items-center gap-2.5 sm:gap-3">
              {hasMultiple && (
                <span className="px-2 py-0.5 rounded-sm bg-white/10 border border-[#C5A059]/40 text-[11px] font-semibold text-[#DFC58E] tabular-nums shrink-0">
                  {currentIndex + 1} / {products.length}
                </span>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] text-[#DFC58E] truncate">
                  <span className="truncate">
                    {product.categoryLabel?.[lang] ?? t.categoryTags[product.category]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#FAF7F2]/75 shrink-0">{product.sku}</span>
                </div>
                <h2
                  id="quick-view-title"
                  className="text-sm sm:text-base font-bold text-[#FAF7F2] truncate"
                  style={{
                    fontFamily: lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
                  }}
                >
                  {product.title[lang]}
                </h2>
              </div>
            </div>

            {/* Top Controls: Zoom + Details Toggle + Close */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? t.fullScreen.zoomOut : t.fullScreen.zoomIn}
                title={zoomed ? t.fullScreen.zoomOut : t.fullScreen.zoomIn}
                className="h-9 sm:h-10 px-2.5 sm:px-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[#FAF7F2] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                <span className="hidden md:inline">
                  {zoomed ? t.fullScreen.zoomOut : t.fullScreen.zoomIn}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowDetails((d) => !d)}
                aria-expanded={showDetails}
                className={`h-9 sm:h-10 px-3 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  showDetails
                    ? 'bg-[#C5A059] text-[#241614] border-[#C5A059]'
                    : 'bg-white/10 hover:bg-white/20 border-white/15 text-[#FAF7F2]'
                }`}
              >
                <Info className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">
                  {showDetails ? t.fullScreen.hideDetails : t.fullScreen.showDetails}
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeLabel}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-[#6D1A1A] border border-white/25 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Full-Screen Image Canvas */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden">
            {/* Prev Arrow */}
            {hasMultiple && !zoomed && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.fullScreen.prevAria}
                className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-[#6D1A1A] border border-[#C5A059]/45 text-white inline-flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}

            {/* Next Arrow */}
            {hasMultiple && !zoomed && (
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.fullScreen.nextAria}
                className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-[#6D1A1A] border border-[#C5A059]/45 text-white inline-flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}

            {/* Full-Viewport Portrait Photo */}
            <div
              className={`w-full h-full flex items-center justify-center ${
                zoomed ? 'overflow-auto p-4 cursor-zoom-out' : 'px-2 sm:px-14 py-1 cursor-zoom-in'
              }`}
              onClick={() => setZoomed((z) => !z)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <SafeImage
                src={currentImageSrc}
                alt={`${product.title[lang]}${hasMultipleImages ? ` - ${safeImageIndex + 1}` : ''}`}
                fallbackTitle={product.title[lang]}
                loading="eager"
                className={`transition-transform duration-200 select-none ${
                  zoomed
                    ? 'max-w-none w-[160vw] sm:w-auto sm:h-[165dvh] object-contain'
                    : 'max-w-full max-h-full w-auto h-full object-contain'
                }`}
              />
            </div>

            {/* Badge on top-left inside full screen */}
            {product.badge && !zoomed && (
              <span
                className={`pointer-events-none absolute top-2 left-3 sm:left-6 px-2.5 py-1 rounded-sm text-[11px] font-semibold shadow-sm ${
                  product.badgeTone === 'gold'
                    ? 'bg-[#C5A059] text-[#241614]'
                    : 'bg-[#6D1A1A] text-[#FAF7F2]'
                }`}
              >
                {product.badge[lang]}
              </span>
            )}

            {/* Multi-Image Gallery Controls inside Full Screen */}
            {hasMultipleImages && !zoomed && (
              <div
                className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-black/65 border border-[#C5A059]/45 backdrop-blur-xs"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label={lang === 'hi' ? 'पिछली तस्वीर' : 'Previous photo'}
                  className="w-7 h-7 rounded-full hover:bg-white/15 text-[#FAF7F2] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1.5" role="tablist">
                  {gallery.map((_, idx) => {
                    const isActive = idx === safeImageIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`${idx + 1} / ${gallery.length}`}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                          isActive ? 'w-5 bg-[#DFC58E]' : 'w-1.5 bg-white/55 hover:bg-white'
                        }`}
                      />
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label={lang === 'hi' ? 'अगली तस्वीर' : 'Next photo'}
                  className="w-7 h-7 rounded-full hover:bg-white/15 text-[#FAF7F2] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-semibold text-[#DFC58E] tabular-nums pr-1">
                  {safeImageIndex + 1}/{gallery.length}
                </span>
              </div>
            )}
          </div>

          {/* Bottom Full-Screen Action & Quick Size Bar */}
          <div className="relative z-20 px-3 sm:px-6 py-3 bg-gradient-to-t from-black/95 via-black/85 to-black/65 border-t border-white/10 shrink-0">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 lg:gap-4">
              {/* Price + Compact Size/Stitching Pills */}
              <div className="flex flex-wrap items-center justify-between sm:justify-start gap-x-4 gap-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-xl sm:text-2xl font-bold text-[#DFC58E] tabular-nums">
                    {formatINR(product.price)}
                  </span>
                  {product.mrp && product.mrp > product.price && (
                    <span className="text-xs sm:text-sm text-white/55 line-through tabular-nums">
                      {formatINR(product.mrp)}
                    </span>
                  )}
                </div>

                {/* Quick Size / Stitching Strip */}
                <div
                  className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5"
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
                        className={`h-8 px-2.5 rounded-md text-[11.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#C5A059] text-[#241614] border-[#C5A059]'
                            : 'bg-white/10 text-[#FAF7F2] border-white/20 hover:border-[#C5A059]'
                        }`}
                      >
                        {getShortSizeDisplay(size, lang)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="h-10 sm:h-11 px-3 sm:px-5 rounded-lg bg-[#6D1A1A] hover:bg-[#822121] border border-[#C5A059]/40 text-[#FAF7F2] text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      <span>{t.addedToBag}</span>
                    </>
                  ) : (
                    <span>{t.addToBag}</span>
                  )}
                </button>

                <a
                  href={buildWhatsAppUrl(buildSingleOrderMessage(product, selectedSize, quantity, lang))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 sm:h-11 px-3 sm:px-5 rounded-lg bg-[#167A41] hover:bg-[#116234] text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{t.whatsappOrderShort}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Optional Slide-Over Outfit Details & Size Guide Drawer inside Full-Screen */}
          <AnimatePresence>
            {showDetails && (
              <div className="fixed inset-0 z-30 flex items-end md:items-stretch md:justify-end">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowDetails(false)}
                  className="fixed inset-0 bg-black/55"
                />
                <motion.div
                  initial={{ y: '100%', x: 0 }}
                  animate={{ y: 0, x: 0 }}
                  exit={{ y: '100%', x: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-full md:max-w-md max-h-[82dvh] md:max-h-full bg-[#FAF7F2] text-[#241614] rounded-t-2xl md:rounded-none md:border-l border-[#E6D5B8] shadow-2xl overflow-y-auto p-5 sm:p-6 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E6D5B8]">
                    <div>
                      <p className="text-xs font-medium text-[#8C6A2E]">
                        {product.categoryLabel?.[lang] ?? t.categoryTags[product.category]} ·{' '}
                        {product.sku}
                      </p>
                      <h3
                        className="mt-1 text-lg font-bold text-[#241614] leading-snug"
                        style={{
                          fontFamily:
                            lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
                        }}
                      >
                        {product.title[lang]}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowDetails(false)}
                      aria-label={t.closeLabel}
                      className="w-8 h-8 rounded-full border border-[#E6D5B8] bg-white text-[#241614] hover:bg-[#6D1A1A] hover:text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Price */}
                  <div className="mt-3 flex items-baseline gap-2.5 flex-wrap">
                    <span className="text-2xl font-bold text-[#6D1A1A] tabular-nums">
                      {formatINR(product.price)}
                    </span>
                    {product.mrp && product.mrp > product.price && (
                      <>
                        <span className="text-sm text-[#8F7B75] line-through tabular-nums">
                          {t.mrpLabel} {formatINR(product.mrp)}
                        </span>
                        <span className="text-xs font-semibold text-[#167A41] tabular-nums">
                          {t.saveAmount(formatINR(product.mrp - product.price))}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-[11.5px] text-[#7A615B] mt-0.5">{t.inclTaxes}</p>

                  <p className="mt-3.5 text-sm text-[#4A3733] leading-relaxed">
                    {product.description[lang]}
                  </p>

                  {/* Size Guide Toggle */}
                  <div className="mt-4 pt-3 border-t border-[#E6D5B8]">
                    <button
                      type="button"
                      onClick={() => setShowSizeGuide((v) => !v)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6D1A1A] hover:underline cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>{t.sizeGuideToggle}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          showSizeGuide ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {showSizeGuide && (
                      <div className="mt-2.5 p-3 rounded-lg bg-white border border-[#E6D5B8] text-xs">
                        <table className="w-full text-left tabular-nums">
                          <thead>
                            <tr className="border-b border-[#E6D5B8] text-[#8C6A2E]">
                              <th className="py-1 font-semibold">{t.sizeGuideHeaders.size}</th>
                              <th className="py-1 font-semibold">{t.sizeGuideHeaders.bust}</th>
                              <th className="py-1 font-semibold">{t.sizeGuideHeaders.waist}</th>
                              <th className="py-1 font-semibold">{t.sizeGuideHeaders.hip}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#F3ECE0] text-[#241614]">
                            {SIZE_GUIDE_ROWS.map((row) => (
                              <tr key={row.size}>
                                <td className="py-1.5 font-semibold">{row.size}</td>
                                <td className="py-1.5">{row.bust}</td>
                                <td className="py-1.5">{row.waist}</td>
                                <td className="py-1.5">{row.hip}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <p className="mt-2 text-[11px] text-[#7A615B]">{t.sizeGuideNote}</p>
                      </div>
                    )}
                  </div>

                  {/* Quantity Stepper */}
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#241614]">{t.quantityLabel}</span>
                    <div className="inline-flex items-center rounded-lg border border-[#E6D5B8] bg-white">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-9 h-9 inline-flex items-center justify-center text-[#6D1A1A] hover:bg-[#FAF7F2] rounded-l-lg cursor-pointer disabled:opacity-40"
                        disabled={quantity <= 1}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-semibold tabular-nums text-[#241614]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                        aria-label="Increase quantity"
                        className="w-9 h-9 inline-flex items-center justify-center text-[#6D1A1A] hover:bg-[#FAF7F2] rounded-r-lg cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Craft Details */}
                  <dl className="mt-5 pt-4 border-t border-[#E6D5B8] space-y-2 text-[13px]">
                    {(
                      [
                        ['fabric', t.detailLabels.fabric],
                        ['work', t.detailLabels.work],
                        ['includes', t.detailLabels.includes],
                        ['occasion', t.detailLabels.occasion],
                        ['care', t.detailLabels.care],
                      ] as const
                    ).map(([key, label]) => (
                      <div key={key} className="grid grid-cols-12 gap-2">
                        <dt className="col-span-4 text-[#7A615B] font-medium">{label}</dt>
                        <dd className="col-span-8 text-[#241614]">{product.details[key][lang]}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-4 text-xs text-[#8C6A2E]">{t.customFitNote}</p>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
