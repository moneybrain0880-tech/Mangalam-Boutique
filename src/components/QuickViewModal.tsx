import { Check, ChevronDown, Minus, Plus, Ruler, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { getShortSizeDisplay, SIZE_GUIDE_ROWS } from '../data/products';
import type { Translations } from '../data/translations';
import type { Language, Product } from '../types/store';
import { buildSingleOrderMessage, buildWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface QuickViewModalProps {
  product: Product | null;
  initialSizeCode: string;
  lang: Language;
  t: Translations;
  onClose: () => void;
  onAddToBag: (product: Product, sizeCode: string, quantity: number) => void;
}

export function QuickViewModal({
  product,
  initialSizeCode,
  lang,
  t,
  onClose,
  onAddToBag,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState(initialSizeCode);
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(initialSizeCode || product.defaultSizeCode);
      setQuantity(1);
      setShowSizeGuide(false);
      setAddedFeedback(false);
    }
  }, [product, initialSizeCode]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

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
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B0909]/65 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[92vh] sm:max-h-[88vh] bg-[#FAF7F2] rounded-t-2xl sm:rounded-2xl border border-[#E6D5B8] shadow-2xl overflow-hidden flex flex-col md:grid md:grid-cols-12"
          >
            {/* Floating Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeLabel}
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/95 border border-[#E6D5B8] text-[#241614] hover:bg-[#6D1A1A] hover:text-white hover:border-[#6D1A1A] inline-flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Left Column: Portrait Lookbook Image */}
            <div
              className={`md:col-span-5 relative shrink-0 overflow-hidden ${
                product.imageFit === 'contain'
                  ? 'h-[44vh] md:h-auto bg-gradient-to-b from-[#F8F4EC] to-[#EFE8DA]'
                  : 'max-h-[42vh] md:max-h-none bg-[#F3ECE0]'
              }`}
            >
              <div className="w-full h-full aspect-[3/4] md:aspect-auto">
                <SafeImage
                  src={product.imageUrl}
                  alt={product.title[lang]}
                  fallbackTitle={product.title[lang]}
                  loading="eager"
                  className={`w-full h-full ${
                    product.imageFit === 'contain'
                      ? 'object-contain object-center p-2'
                      : 'object-cover object-top'
                  }`}
                />
              </div>
              {product.badge && (
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-sm text-xs font-semibold shadow-xs ${
                    product.badgeTone === 'gold'
                      ? 'bg-[#C5A059] text-[#241614]'
                      : 'bg-[#6D1A1A] text-[#FAF7F2]'
                  }`}
                >
                  {product.badge[lang]}
                </span>
              )}
            </div>

            {/* Right Column: Contiguous Purchase Module */}
            <div className="md:col-span-7 overflow-y-auto p-5 sm:p-7 flex flex-col">
              <div className="flex items-center gap-2 text-xs font-medium text-[#8C6A2E] pr-8">
                <span>{t.categoryTags[product.category]}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-[#7A615B]">{product.sku}</span>
              </div>

              <h2
                id="quick-view-title"
                className="mt-1.5 text-[21px] sm:text-[25px] font-bold text-[#241614] leading-[1.28] pr-6"
                style={{
                  fontFamily: lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
                }}
              >
                {product.title[lang]}
              </h2>

              {/* Price Block */}
              <div className="mt-3 flex items-baseline gap-3 flex-wrap">
                <span className="text-2xl sm:text-[26px] font-bold text-[#6D1A1A] tabular-nums">
                  {formatINR(product.price)}
                </span>
                {product.mrp && product.mrp > product.price && (
                  <>
                    <span className="text-base text-[#8F7B75] line-through tabular-nums">
                      {t.mrpLabel} {formatINR(product.mrp)}
                    </span>
                    <span className="text-xs font-semibold text-[#167A41] tabular-nums">
                      {t.saveAmount(formatINR(product.mrp - product.price))}
                    </span>
                  </>
                )}
              </div>
              <p className="text-[11.5px] text-[#7A615B] mt-0.5">{t.inclTaxes}</p>

              <p className="mt-4 text-sm text-[#4A3733] leading-relaxed">
                {product.description[lang]}
              </p>

              {/* Size / Stitching Picker + Size Guide */}
              <div className="mt-5 pt-4 border-t border-[#E6D5B8]">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-semibold text-[#241614]">
                    {product.sizes.length === 6
                      ? t.sizeOrStitchingLabel
                      : product.isUnstitchedSet
                        ? t.stitchingLabel
                        : product.isFreeSizeSaree
                          ? t.freeSizeBlouseLabel
                          : t.sizeLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#6D1A1A] hover:underline cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>{t.sizeGuideToggle}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        showSizeGuide ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {product.sizes.length === 6 ? (
                  <div
                    className="space-y-2"
                    role="radiogroup"
                    aria-label={t.sizeOrStitchingLabel}
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {product.sizes.slice(0, 2).map((size) => {
                        const active = selectedSize === size.code;
                        return (
                          <button
                            key={size.code}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setSelectedSize(size.code)}
                            className={`h-10 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[#6D1A1A] text-[#FAF7F2] border-[#6D1A1A]'
                                : 'bg-white text-[#241614] border-[#E6D5B8] hover:border-[#C5A059]'
                            }`}
                          >
                            {getShortSizeDisplay(size, lang)}
                          </button>
                        );
                      })}
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {product.sizes.slice(2).map((size) => {
                        const active = selectedSize === size.code;
                        return (
                          <button
                            key={size.code}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setSelectedSize(size.code)}
                            className={`h-10 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[#6D1A1A] text-[#FAF7F2] border-[#6D1A1A]'
                                : 'bg-white text-[#241614] border-[#E6D5B8] hover:border-[#C5A059]'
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
                    className={`grid gap-2 ${
                      product.sizes.length === 2 ? 'grid-cols-2' : 'grid-cols-4'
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
                          className={`h-10 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#6D1A1A] text-[#FAF7F2] border-[#6D1A1A]'
                              : 'bg-white text-[#241614] border-[#E6D5B8] hover:border-[#C5A059]'
                          }`}
                        >
                          {getShortSizeDisplay(size, lang)}
                        </button>
                      );
                    })}
                  </div>
                )}

                {showSizeGuide && (
                  <div className="mt-3 p-3 rounded-lg bg-white border border-[#E6D5B8] text-xs">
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

              {/* Action Buttons */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#6D1A1A] hover:bg-[#521212] text-[#FAF7F2] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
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
                  className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#167A41] hover:bg-[#116234] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{t.whatsappOrderShort}</span>
                </a>
              </div>

              {/* Outfit Craft Details */}
              <dl className="mt-6 pt-4 border-t border-[#E6D5B8] space-y-2 text-[13px]">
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
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
